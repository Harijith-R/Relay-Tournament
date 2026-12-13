import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OG_BANNER_IMAGE_URL, TOURNAMENT } from '../data/tournament';
import { CLOSING_STATEMENT } from '../data/rules';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ArenaImage } from '../components/ui/ArenaImage';
import { OrganisingCommitteeSection } from '../components/about/OrganisingCommitteeSection';
import { usePageSeo } from '../lib/seo';

export default function About() {
  usePageSeo({
    title: 'About | RELAY TOURNAMENT 2026',
    description:
      'Learn about RELAY TOURNAMENT 2026, its 100-point team format, sportsmanship values, and the Organising Committee – Crown & Relay Tournament 2026.',
  });

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="01"
          kicker="Championship Overview"
          title={`About ${TOURNAMENT.officialName}`}
          subtitle="ONE COURT. SIX TEAMS. ONE CHAMPION. Built around team depth, tactical captaincy, and uninterrupted 100-point Men's Doubles badminton."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 min-h-[280px] border border-[#292E33]">
            <ArenaImage
              src={OG_BANNER_IMAGE_URL}
              alt="RELAY TOURNAMENT 2026 championship court sightline"
              containerClassName="w-full h-full"
              className="w-full h-full object-cover"
              fallbackLabel={TOURNAMENT.officialName}
            />
          </div>

          <div className="lg:col-span-6 bg-[#15191D] border border-[#292E33] p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                Tournament Objectives & Team Competition
              </h2>
              <p className="text-sm sm:text-base text-[#A0A6AD] leading-relaxed">
                {TOURNAMENT.officialName} brings six squads together at {TOURNAMENT.venue} on {TOURNAMENT.date} for a
                high-stakes Men’s Doubles 100-point team relay championship. Unlike individual knockout draws, every
                rally contributes to a continuous 100-point race where all eight official squad members must step onto
                the court.
              </p>
              <p className="text-sm sm:text-base text-[#A0A6AD] leading-relaxed">
                Opposing captains trigger mandatory eliminations at 25, 50, and 75 points, demanding deep squad balance,
                disciplined rotation planning, and fair play across every exchange.
              </p>
            </div>

            <div className="pt-6 border-t border-[#292E33] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Separate Morning Event</div>
                <div className="mt-1 font-display text-lg font-bold uppercase text-[#F4F4F0]">
                  Crown Tournament (6:30 AM – 7:30 AM)
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Governance</div>
                <div className="mt-1 font-display text-lg font-bold uppercase text-[#C6FF00]">
                  {TOURNAMENT.organiserAttribution}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#292E33] bg-[#15191D]">
          {[
            {
              num: '01',
              title: 'Sportsmanship & Fair Play',
              body: 'Captains uphold participation guarantees, respect opposing-captain elimination calls, and oversee group-stage officiating with integrity.',
            },
            {
              num: '02',
              title: 'Event Venue',
              body: `${TOURNAMENT.venue} hosted Group A on Court 5, Group B on Court 3, and the Grand Final on Court 4 on ${TOURNAMENT.date}.`,
            },
            {
              num: '03',
              title: 'Organising Committee',
              body: `All draw lots, tie-breakers, and rule interpretations are governed by ${TOURNAMENT.organiserAttribution}.`,
            },
          ].map((item) => (
            <div key={item.num} className="p-6 sm:p-8 border-r border-b border-[#292E33]">
              <div className="font-display text-2xl font-extrabold text-[#C6FF00] tabular-nums">{item.num}</div>
              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase text-[#F4F4F0]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#A0A6AD] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        {/* 02. Founder & Organising Committee */}
        <section className="pt-4 space-y-10" aria-label="Founder and Organising Committee">
          <SectionHeader
            index="02"
            kicker="Tournament Governance"
            title="Founder & Organising Committee"
            subtitle={`Official tournament leadership for ${TOURNAMENT.officialName} and the ${TOURNAMENT.organiserAttribution}.`}
          />
          <OrganisingCommitteeSection />
        </section>

        <div className="bg-[#15191D] border border-[#292E33] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-extrabold uppercase text-[#F4F4F0]">{CLOSING_STATEMENT}</p>
            <p className="mt-1 text-xs text-[#777E86]">{TOURNAMENT.organiserAttribution}</p>
          </div>
          <Link
            to="/teams"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6FF00] text-[#090B0D] font-display font-extrabold text-sm uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Six Teams</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
