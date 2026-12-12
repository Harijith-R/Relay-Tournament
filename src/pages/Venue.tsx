import { ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { ARENA_IMAGE_URL, TOURNAMENT } from '../data/tournament';
import { ArenaImage } from '../components/ui/ArenaImage';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageSeo } from '../lib/seo';

export default function Venue() {
  usePageSeo({
    title: 'Venue & Directions | RELAY TOURNAMENT 2026',
    description:
      'Muthooth Badminton Academy hosts RELAY TOURNAMENT 2026 on 13 December 2026 across two dedicated Relay courts.',
  });

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="01"
          kicker="Official Host Arena"
          title={TOURNAMENT.venue}
          subtitle="All Crown Tournament Finals and RELAY TOURNAMENT 2026 group-stage and Grand Final fixtures take place on-site on 13 December 2026."
          action={
            <a
              href={TOURNAMENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-base uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors whitespace-nowrap shrink-0"
            >
              <span>GET DIRECTIONS</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#292E33] bg-[#15191D] items-stretch">
          <div className="lg:col-span-7 min-h-[300px] sm:min-h-[440px]">
            <ArenaImage
              src={ARENA_IMAGE_URL}
              alt="Muthooth Badminton Academy two-court layout"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
              fallbackLabel={TOURNAMENT.venue}
              priority
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#292E33]">
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6FF00]">
                  <MapPin className="w-4 h-4" />
                  <span>Arena Specifications</span>
                </div>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                  {TOURNAMENT.venue}
                </h2>
              </div>

              <dl className="space-y-4 pt-6 border-t border-[#292E33] text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Tournament Date</dt>
                  <dd className="font-semibold text-[#F4F4F0] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#C6FF00]" />
                    <span>{TOURNAMENT.date}</span>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Relay Courts</dt>
                  <dd className="font-semibold text-[#F4F4F0] tabular-nums">
                    {TOURNAMENT.courtsCount} Dedicated Courts
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Court 1 Assignment</dt>
                  <dd className="font-semibold text-[#F4F4F0]">Group A & Grand Final</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Court 2 Assignment</dt>
                  <dd className="font-semibold text-[#F4F4F0]">Group B Group Stage</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Morning Opening</dt>
                  <dd className="font-semibold text-[#F4F4F0] tabular-nums">6:30 AM (Crown Finals)</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#777E86]">Relay Briefing</dt>
                  <dd className="font-semibold text-[#C6FF00] tabular-nums">8:30 AM</dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-[#292E33] space-y-3">
              <a
                href={TOURNAMENT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-base uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors"
              >
                <span>GET DIRECTIONS</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <p className="text-xs text-[#777E86] text-center">
                Opens official venue pin in Google Maps
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
