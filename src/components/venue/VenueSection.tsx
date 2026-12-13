import { ArrowUpRight, MapPin } from 'lucide-react';
import { ARENA_IMAGE_URL, TOURNAMENT } from '../../data/tournament';
import { ArenaImage } from '../ui/ArenaImage';

export function VenueSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#292E33] bg-[#15191D] items-stretch">
      <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px]">
        <ArenaImage
          src={ARENA_IMAGE_URL}
          alt="Muthooth Badminton Academy indoor two-court championship setup"
          containerClassName="w-full h-full"
          className="w-full h-full object-cover"
          fallbackLabel={TOURNAMENT.venue}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#090B0D]/80 via-transparent to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4F4F0]">
          <span>Courts 3, 4 & 5 · Group A, Group B & Grand Final</span>
          <span className="text-[#C6FF00]">13 December 2026</span>
        </div>
      </div>

      <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#292E33]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Official Championship Venue</span>
          </div>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
            {TOURNAMENT.venue}
          </h3>
          <p className="mt-3 text-sm text-[#A0A6AD] leading-relaxed">
            Host arena for both the morning Crown Tournament Finals and the full RELAY TOURNAMENT 2026 championship
            across Court 5 (Group A), Court 3 (Group B), and Court 4 (Grand Final).
          </p>

          <dl className="mt-6 pt-6 border-t border-[#292E33] space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#777E86]">Tournament Date</dt>
              <dd className="font-semibold text-[#F4F4F0]">{TOURNAMENT.date}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#777E86]">Court Allocation</dt>
              <dd className="font-semibold text-[#F4F4F0] tabular-nums">Courts 3, 4 & 5</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#777E86]">Captain Briefing</dt>
              <dd className="font-semibold text-[#F4F4F0] tabular-nums">8:30 AM</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8 pt-6 border-t border-[#292E33]">
          <a
            href={TOURNAMENT.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-base uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors"
          >
            <span>GET DIRECTIONS</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
