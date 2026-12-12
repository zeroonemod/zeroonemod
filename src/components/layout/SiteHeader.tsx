import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { HEADER_LINKS, type HeaderLink } from '@/lib/navigation';
import { buttonClasses } from '@/components/ui/Button';
import { TrustpilotLink } from '@/components/ui/TrustpilotLink';
import { Wordmark } from '@/components/layout/Wordmark';
import { isTeamRole } from '@/features/auth/roles';
import { useAuth } from '@/features/auth/useAuth';

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `relative py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-200 hover:text-white after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:bg-brand-500 after:transition-transform after:duration-200 ${
    isActive ? 'text-white after:scale-x-100' : 'text-neutral-400 after:scale-x-0 hover:after:scale-x-100'
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center border-b border-white/[0.08] text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-200 hover:text-white ${
    isActive ? 'text-white' : 'text-neutral-300'
  }`;

/** Desktop link with a small dropdown: opens on hover, focus or click, closes on Escape, outside click or navigation. */
function DesktopDropdown({ link }: { link: HeaderLink }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(true)}
        className={`${desktopLinkClass({ isActive: location.pathname === link.to })} inline-flex items-center gap-1`}
      >
        {link.label}
        <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <ul className="absolute left-0 top-full z-50 min-w-[13rem] rounded-xl border border-white/10 bg-canvas p-2 shadow-2xl">
          {link.children?.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-neutral-300 transition-colors duration-200 hover:bg-white/5 hover:text-white"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { status, profile } = useAuth();
  // Signed-in visitors get a shortcut to their own area instead of the log in link.
  const account =
    status !== 'signed_in' || !profile
      ? { to: '/login', label: 'Log in / Create account' }
      : isTeamRole(profile.role)
        ? { to: '/admin', label: 'Dashboard' }
        : { to: '/dashboard', label: 'My Jobs' };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-canvas backdrop-blur-md lg:bg-canvas/90">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 sm:px-8">
        <div className="hidden items-center justify-start lg:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-6 xl:gap-8">
              {HEADER_LINKS.map((link) =>
                link.children ? (
                  <DesktopDropdown key={link.label} link={link} />
                ) : (
                  <li key={link.to}>
                    {link.to.includes('#') ? (
                      <Link to={link.to} className={desktopLinkClass({ isActive: false })}>
                        {link.label}
                      </Link>
                    ) : (
                      <NavLink to={link.to} className={desktopLinkClass}>
                        {link.label}
                      </NavLink>
                    )}
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>

        {/* A real page load, so clicking the logo refreshes everything. */}
        <a href="/" aria-label="ZEROONEMOD home" className="col-start-2 justify-self-center rounded-sm">
          <Wordmark />
        </a>

        <div className="col-start-3 flex items-center justify-end gap-5">
          {/* Sits in the free space between the logo and the account link on wide screens. */}
          <TrustpilotLink label="Trustpilot" className="mx-auto hidden h-9 px-3 text-xs font-medium uppercase tracking-[0.14em] text-neutral-300 xl:inline-flex" />
          <Link
            to={account.to}
            className="hidden text-xs font-medium uppercase tracking-[0.14em] text-neutral-400 transition-colors duration-200 hover:text-white lg:inline-block"
          >
            {account.label}
          </Link>
          <Link to="/submit" className={buttonClasses('primary', 'sm', 'hidden whitespace-nowrap lg:inline-flex')}>
            Submit File
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors duration-200 hover:bg-white/5 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-white/[0.08] bg-canvas shadow-2xl lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4">
            {HEADER_LINKS.flatMap((link) =>
              (link.children ?? [link]).map((item) => (
                <li key={item.to}>
                  {item.to.includes('#') ? (
                    <Link to={item.to} onClick={closeMenu} className={mobileLinkClass({ isActive: false })}>
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink to={item.to} onClick={closeMenu} className={mobileLinkClass}>
                      {item.label}
                    </NavLink>
                  )}
                </li>
              )),
            )}
            <li>
              <NavLink to={account.to} onClick={closeMenu} className={mobileLinkClass}>
                {account.label}
              </NavLink>
            </li>
            <li>
              <TrustpilotLink label="Review us on Trustpilot" className="flex min-h-14 border-b border-white/[0.08] text-sm font-medium uppercase tracking-[0.14em] text-neutral-300" />
            </li>
            <li className="py-4">
              <Link to="/submit" onClick={closeMenu} className={buttonClasses('primary', 'lg', 'w-full')}>
                Submit File
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
