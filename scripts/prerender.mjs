// Runs after `vite build`: writes one HTML file per public page, plus sitemap.xml, llms.txt, app.html and 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const env = loadEnv('production', root, 'VITE_');

/** The FAQ comes from the database; it is baked into the HTML so crawlers can read it. */
async function loadFaq() {
  try {
    const response = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/faq_items?select=id,question,answer&order=sort_order.asc`, {
      headers: { apikey: env.VITE_SUPABASE_ANON_KEY, Authorization: `Bearer ${env.VITE_SUPABASE_ANON_KEY}` },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn(`prerender: FAQ not included (${error.message})`);
    return null;
  }
}

const faq = await loadFaq();
if (faq?.length) globalThis.__ZOM_FAQ__ = faq;

const { render, PAGE_SEO, SERVICE_PAGES, servicePagePath, SITE_CONFIG } = await import(
  pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href
);
const site = SITE_CONFIG.url.replace(/\/$/, '');
const template = await readFile(join(dist, 'index.html'), 'utf8');

const attr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

function setHead(html, { title, description, url, robots = 'index, follow' }) {
  const meta = (key, name, content) => (source) =>
    source.replace(new RegExp(`<meta\\s+${key}="${name}"\\s+content="[^"]*"\\s*/?>`), () => `<meta ${key}="${name}" content="${attr(content)}" />`);
  return [
    (source) => source.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${attr(title)}</title>`),
    meta('name', 'description', description),
    meta('name', 'robots', robots),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    (source) => source.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${url}" />`),
  ].reduce((source, step) => step(source), html);
}

const organization = {
  '@type': 'Organization',
  '@id': `${site}/#organization`,
  name: SITE_CONFIG.name,
  url: `${site}/`,
  logo: `${site}/icon-512.png`,
  email: SITE_CONFIG.businessEmail,
  address: { '@type': 'PostalAddress', addressLocality: 'Barcelona', addressCountry: 'ES' },
  knowsLanguage: ['en', 'es', 'it', 'sq'],
  sameAs: [
    'https://www.instagram.com/zeroonemod',
    'https://www.tiktok.com/@zeroonemod',
    'https://www.trustpilot.com/review/zeroonemod.com',
  ],
};

const question = (item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } });

function structuredData(path, seo, url) {
  const graph = [
    organization,
    { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: SITE_CONFIG.name, inLanguage: 'en', publisher: { '@id': organization['@id'] } },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: seo.title, description: seo.description, isPartOf: { '@id': `${site}/#website` } },
  ];
  const service = SERVICE_PAGES.find((page) => servicePagePath(page) === path);

  if (path !== '/') {
    const trail = [['Home', `${site}/`]];
    if (service) {
      const parent = `/${service.unit.toLowerCase()}-services`;
      trail.push([PAGE_SEO[parent].name, `${site}${parent}`]);
    }
    trail.push([seo.name, url]);
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
    });
  }
  if (service || path === '/ecu-services' || path === '/tcu-services') {
    graph.push({
      '@type': 'Service',
      name: service ? service.heading : seo.name,
      serviceType: service ? service.heading : seo.name,
      description: seo.description,
      url,
      provider: { '@id': organization['@id'] },
      areaServed: 'Worldwide',
    });
  }
  const questions = service ? service.faq : path === '/' || path === '/contact' ? (faq ?? []) : [];
  if (questions.length) graph.push({ '@type': 'FAQPage', mainEntity: questions.map(question) });

  return `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
}

async function write(file, contents) {
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, contents);
}

const faqScript = faq?.length ? `<script>window.__ZOM_FAQ__=${json(faq)}</script>` : '';

for (const [path, seo] of Object.entries(PAGE_SEO)) {
  const url = path === '/' ? `${site}/` : `${site}${path}`;
  const body = await render(path);
  const html = setHead(template, { ...seo, url })
    .replace('</head>', () => `  ${structuredData(path, seo, url)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>${path === '/' || path === '/contact' ? faqScript : ''}`);
  await write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, html);
}

// Empty shell for the account, admin and login screens; never indexed.
await write('app.html', setHead(template, { title: 'ZEROONEMOD', description: 'ZEROONEMOD account', url: `${site}/`, robots: 'noindex, nofollow' }).replace(/\s*<link rel="canonical"[^>]*>/, ''));

const notFound = await render('/page-not-found');
await write(
  '404.html',
  setHead(template, { title: 'Page not found | ZEROONEMOD', description: 'This page does not exist.', url: `${site}/`, robots: 'noindex' })
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace('<div id="root"></div>', () => `<div id="root">${notFound}</div>`),
);

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(PAGE_SEO).map((path) => `  <url><loc>${site}${path}</loc><lastmod>${today}</lastmod></url>`);
await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

// A plain-text summary for AI assistants (https://llmstxt.org).
const link = (path) => `- [${PAGE_SEO[path].name}](${site}${path}): ${PAGE_SEO[path].description}`;
await write(
  'llms.txt',
  [
    '# ZEROONEMOD',
    '',
    '> Engineering-led remote ECU and TCU file services for workshops, garages and automotive professionals. Based in Barcelona, Spain; files are handled online.',
    '',
    `Customers upload an original ECU or TCU file, receive a technical review and quotation, pay, and download the finished file through a secure link. Replies in English, Spanish, Italian or Albanian. Contact: ${SITE_CONFIG.businessEmail}.`,
    'Emissions-related modifications are for motorsport and off-road use only, where legally permitted.',
    '',
    '## Services',
    ...Object.keys(PAGE_SEO).filter((path) => path.startsWith('/ecu-services') || path.startsWith('/tcu-services')).map(link),
    '',
    '## Company',
    ...['/how-it-works', '/b2b-partnerships', '/about', '/contact', '/submit'].map(link),
    ...(faq?.length ? ['', '## Frequently asked questions', ...faq.flatMap((item) => ['', `### ${item.question}`, item.answer])] : []),
    '',
  ].join('\n'),
);

await rm(join(root, 'dist-ssr'), { recursive: true, force: true });
console.log(`prerender: ${urls.length} pages, sitemap.xml, llms.txt`);
