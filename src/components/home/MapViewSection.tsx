import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

// An illustrative calibration map, drawn like the 2D view of an ECU map editor. Not data from a real vehicle.
const RPM = [1000, 1250, 1500, 1750, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
const ORIGINAL = [180, 240, 300, 320, 320, 320, 310, 285, 260, 230, 200];
const MODIFIED = [190, 265, 350, 390, 400, 395, 375, 345, 310, 270, 225];

const Y_MIN = 150;
const Y_MAX = 450;
const Y_TICKS = [150, 200, 250, 300, 350, 400, 450];
const UNIT = 'Nm';

const MODIFIED_COLOR = '#E11D2E';
/** Gray and dashed: the original is the reference the modified line is read against. */
const ORIGINAL_COLOR = '#8A8A8A';

const MARGIN = { top: 16, right: 16, bottom: 44, left: 60 };

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, width };
}

function MapChart() {
  const { ref, width } = useWidth();
  const [active, setActive] = useState<number | null>(null);

  const height = width < 520 ? 260 : 360;
  const innerWidth = Math.max(width - MARGIN.left - MARGIN.right, 0);
  const innerHeight = height - MARGIN.top - MARGIN.bottom;
  // Breakpoints are evenly spaced, as the columns of a map are.
  const x = (index: number) => MARGIN.left + (innerWidth * index) / (RPM.length - 1);
  const y = (value: number) => MARGIN.top + innerHeight * (1 - (value - Y_MIN) / (Y_MAX - Y_MIN));
  const path = (values: number[]) => values.map((value, i) => `${i ? 'L' : 'M'}${x(i)},${y(value)}`).join(' ');
  const labelEvery = width < 520 ? 2 : 1;

  const pick = (event: PointerEvent<SVGSVGElement>) => {
    const offset = event.clientX - event.currentTarget.getBoundingClientRect().left - MARGIN.left;
    const index = Math.round((offset / innerWidth) * (RPM.length - 1));
    setActive(Math.min(Math.max(index, 0), RPM.length - 1));
  };
  const step = (event: KeyboardEvent<SVGSVGElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const move = event.key === 'ArrowRight' ? 1 : -1;
    setActive((current) => Math.min(Math.max((current ?? (move > 0 ? -1 : RPM.length)) + move, 0), RPM.length - 1));
  };

  return (
    <div ref={ref} className="relative w-full" style={{ minHeight: height }}>
      {width > 0 && (
        <svg
          width={width}
          height={height}
          role="img"
          aria-label="Example 2D map: original and modified values by engine speed. Use the arrow keys to read each point."
          tabIndex={0}
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={() => setActive(null)}
          onKeyDown={step}
          onBlur={() => setActive(null)}
          className="block touch-pan-y select-none rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40"
        >
          <text
            transform={`translate(12 ${MARGIN.top + innerHeight / 2}) rotate(-90)`}
            textAnchor="middle"
            className="fill-neutral-500 text-[11px] uppercase tracking-[0.14em]"
          >
            Torque <tspan className="normal-case">({UNIT})</tspan>
          </text>
          {Y_TICKS.map((tick) => (
            <g key={tick}>
              <line x1={MARGIN.left} x2={width - MARGIN.right} y1={y(tick)} y2={y(tick)} stroke="white" strokeOpacity="0.07" />
              <text x={MARGIN.left - 8} y={y(tick)} textAnchor="end" dominantBaseline="middle" className="fill-neutral-500 font-mono text-[11px]">
                {tick}
              </text>
            </g>
          ))}
          {RPM.map((rpm, i) => (
            <g key={rpm}>
              <line x1={x(i)} x2={x(i)} y1={MARGIN.top} y2={MARGIN.top + innerHeight} stroke="white" strokeOpacity="0.05" />
              {i % labelEvery === 0 && (
                <text x={x(i)} y={MARGIN.top + innerHeight + 18} textAnchor="middle" className="fill-neutral-500 font-mono text-[11px]">
                  {rpm}
                </text>
              )}
            </g>
          ))}
          <text x={MARGIN.left + innerWidth / 2} y={height - 6} textAnchor="middle" className="fill-neutral-500 text-[11px] uppercase tracking-[0.14em]">
            Engine speed (rpm)
          </text>

          {/* The shaded band is the difference between the two maps. */}
          <path d={`${path(MODIFIED)} ${ORIGINAL.map((value, i) => `L${x(i)},${y(value)}`).reverse().join(' ')} Z`} fill={MODIFIED_COLOR} fillOpacity="0.1" />
          <path d={path(ORIGINAL)} fill="none" stroke={ORIGINAL_COLOR} strokeWidth="2" strokeDasharray="6 4" strokeLinejoin="round" />
          <path d={path(MODIFIED)} fill="none" stroke={MODIFIED_COLOR} strokeWidth="2" strokeLinejoin="round" />
          {RPM.map((rpm, i) => (
            <g key={rpm}>
              <circle cx={x(i)} cy={y(ORIGINAL[i])} r={active === i ? 5 : 3} fill={ORIGINAL_COLOR} />
              <circle cx={x(i)} cy={y(MODIFIED[i])} r={active === i ? 5 : 3} fill={MODIFIED_COLOR} />
            </g>
          ))}
          {active !== null && <line x1={x(active)} x2={x(active)} y1={MARGIN.top} y2={MARGIN.top + innerHeight} stroke="white" strokeOpacity="0.35" />}
        </svg>
      )}
      {active !== null && (
        <div
          role="status"
          className="pointer-events-none absolute top-2 z-10 w-40 rounded-lg border border-white/15 bg-canvas/95 p-3 text-xs shadow-2xl"
          style={{ left: x(active) > width / 2 ? x(active) - 172 : x(active) + 12 }}
        >
          <p className="font-mono font-semibold text-white">{RPM[active]} rpm</p>
          <p className="mt-2 flex justify-between gap-3 text-neutral-400">
            Original <span className="font-mono text-neutral-200">{ORIGINAL[active]} {UNIT}</span>
          </p>
          <p className="mt-1 flex justify-between gap-3 text-neutral-400">
            Modified <span className="font-mono text-white">{MODIFIED[active]} {UNIT}</span>
          </p>
        </div>
      )}

      <table className="sr-only">
        <caption>Example map values in {UNIT}</caption>
        <thead>
          <tr>
            <th scope="col">Engine speed (rpm)</th>
            <th scope="col">Original</th>
            <th scope="col">Modified</th>
          </tr>
        </thead>
        <tbody>
          {RPM.map((rpm, i) => (
            <tr key={rpm}>
              <th scope="row">{rpm}</th>
              <td>{ORIGINAL[i]}</td>
              <td>{MODIFIED[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LegendItem({ color, label, dashed = false }: { color: string; label: string; dashed?: boolean }) {
  return (
    <li className="flex items-center gap-2 text-xs text-neutral-300">
      <span className="w-6 border-t-2" style={{ borderColor: color, borderStyle: dashed ? 'dashed' : 'solid' }} aria-hidden="true" />
      {label}
    </li>
  );
}

export function MapViewSection() {
  return (
    <section aria-label="Example calibration map" className="border-t border-white/[0.06] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <figure className="mx-auto w-full max-w-4xl rounded-2xl border border-white/[0.08] border-t-2 border-t-brand-500/60 bg-surface p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-white">Torque Map</p>
            <ul className="flex gap-5">
              <LegendItem color={ORIGINAL_COLOR} label="Original" dashed />
              <LegendItem color={MODIFIED_COLOR} label="Modified" />
            </ul>
          </div>
          <MapChart />
          <figcaption className="mt-4 text-xs leading-relaxed text-neutral-500">
            Illustrative example. Actual values depend on the vehicle, control unit and original file.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
