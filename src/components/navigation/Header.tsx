import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Teams', to: '/teams' },
  { label: 'Results', to: '/results' },
  { label: 'Rules', to: '/rules' },
  { label: 'Venue', to: '/venue' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
];

const MOBILE_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Teams', to: '/teams' },
  { label: 'Results', to: '/results' },
  { label: 'Rules', to: '/rules' },
  { label: 'Schedule', to: '/schedule' },
  { label: 'Venue', to: '/venue' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-16 bg-[#090B0D]/95 backdrop-blur-sm border-b border-[#292E33]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-[#C6FF00]"
          aria-label="RELAY TOURNAMENT 2026 Home"
        >
          <span className="w-7 h-7 bg-[#15191D] border border-[#292E33] flex items-center justify-center shrink-0">
            <span className="font-display font-extrabold text-sm text-[#C6FF00] leading-none">R</span>
          </span>
          <span className="font-display font-extrabold text-xl tracking-[0.06em] uppercase text-[#F4F4F0] whitespace-nowrap">
            RELAY 2026
          </span>
        </Link>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#C6FF00]'
                    : 'text-[#A0A6AD] hover:text-[#F4F4F0]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#C6FF00] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <NavLink
            to="/schedule"
            className={({ isActive }) =>
              `hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-[#F4F4F0] text-[#090B0D]'
                  : 'bg-[#C6FF00] text-[#090B0D] hover:bg-[#d8ff4d]'
              }`
            }
          >
            Schedule
          </NavLink>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#292E33] bg-[#15191D] text-[#F4F4F0] hover:border-[#C6FF00] transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#090B0D] flex flex-col lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="h-16 px-4 sm:px-6 flex items-center justify-between border-b border-[#292E33]">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="font-display font-extrabold text-xl tracking-[0.06em] uppercase text-[#F4F4F0]"
            >
              RELAY 2026
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 border border-[#292E33] bg-[#15191D] text-[#F4F4F0] hover:border-[#C6FF00]"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-2" aria-label="Mobile links">
            {MOBILE_ITEMS.map((item, idx) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-baseline justify-between py-3.5 border-b border-[#292E33] font-display text-3xl font-extrabold uppercase tracking-tight transition-colors ${
                    isActive ? 'text-[#C6FF00]' : 'text-[#F4F4F0] hover:text-[#C6FF00]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-sm font-sans font-semibold tabular-nums text-[#777E86]">
                  0{idx + 1}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="p-6 border-t border-[#292E33] bg-[#15191D]">
            <p className="font-display text-sm font-bold uppercase tracking-wider text-[#F4F4F0]">
              ONE COURT. SIX TEAMS. ONE CHAMPION.
            </p>
            <p className="mt-1 text-xs text-[#A0A6AD]">
              13 December 2026 · Muthooth Badminton Academy
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
