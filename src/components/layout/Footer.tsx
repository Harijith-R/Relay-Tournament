import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TOURNAMENT } from '../../data/tournament';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Teams', to: '/teams' },
  { label: 'Official Results', to: '/results' },
  { label: 'Match Rules', to: '/rules' },
  { label: 'Event Schedule', to: '/schedule' },
  { label: 'Venue', to: '/venue' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
];

export function Footer() {
  return (
    <footer className="bg-[#090B0D] border-t border-[#292E33]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#292E33]">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display font-extrabold text-2xl tracking-[0.06em] uppercase text-[#F4F4F0]"
            >
              <span className="w-7 h-7 bg-[#15191D] border border-[#292E33] flex items-center justify-center text-sm text-[#C6FF00]">
                R
              </span>
              <span>{TOURNAMENT.officialName}</span>
            </Link>
            <p className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#C6FF00]">
              {TOURNAMENT.mainTagline}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#A0A6AD]">
              {TOURNAMENT.secondaryTagline}
            </p>
            <p className="mt-5 text-sm text-[#A0A6AD] leading-relaxed max-w-md">
              {TOURNAMENT.format}. Held on {TOURNAMENT.date} at {TOURNAMENT.venue}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F4F0] mb-4">
              Championship
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#A0A6AD] hover:text-[#C6FF00] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#F4F4F0] mb-4">
              Event Details
            </h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#777E86]">Date</dt>
                <dd className="text-[#F4F4F0] font-medium">{TOURNAMENT.date}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#777E86]">Venue</dt>
                <dd className="text-[#F4F4F0] font-medium">{TOURNAMENT.venue}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#777E86]">Directions</dt>
                <dd className="mt-1">
                  <a
                    href={TOURNAMENT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6FF00] hover:underline"
                  >
                    <span>Open Google Maps</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#777E86]">
          <p>{TOURNAMENT.organiserAttribution}</p>
          <p>
            Crown Tournament precedes Relay on the same day · Two separate competitions
          </p>
        </div>
      </div>
    </footer>
  );
}
