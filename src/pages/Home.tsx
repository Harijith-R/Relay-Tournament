import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/hero/HeroSection';
import { TournamentStatsStrip } from '../components/hero/TournamentStatsStrip';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GroupAllocationSection } from '../components/teams/GroupAllocationSection';
import { TeamCard } from '../components/teams/TeamCard';
import { CaptainSpotlight } from '../components/teams/CaptainSpotlight';
import { RulesHighlightsSection } from '../components/rules/RulesHighlightsSection';
import { ScheduleTimeline } from '../components/schedule/ScheduleTimeline';
import { VenueSection } from '../components/venue/VenueSection';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { RevealSection } from '../components/animations/RevealSection';
import { TEAMS } from '../data/teams';
import { SCHEDULE_HEADING } from '../data/schedule';
import { TOURNAMENT } from '../data/tournament';
import { usePageSeo } from '../lib/seo';

export default function Home() {
  usePageSeo({
    title: 'RELAY TOURNAMENT 2026 | One Court. Six Teams. One Champion.',
    description:
      'Explore Relay Tournament 2026 at Muthooth Badminton Academy. Discover six teams, player profiles, match rules, event timetable and championship information.',
  });

  return (
    <>
      <HeroSection />
      <TournamentStatsStrip />

      {/* 01. Group Allocation */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="01"
            kicker="Tournament Draw Structure"
            title="Group Allocation"
            subtitle="Six teams divided into Group A and Group B. Every team plays the other two sides in its group, with only the group winners advancing to the Grand Final."
            action={
              <Link
                to="/rules"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C6FF00] hover:underline"
              >
                <span>View Full Format Rules</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <GroupAllocationSection />
        </div>
      </section>

      {/* 02. Six-Team Showcase */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="02"
            kicker="Competing Squads"
            title="Six Teams. One Champion."
            subtitle="Explore all six competing squads, their captains, and complete participant lists ahead of the 8:30 AM draw."
            action={
              <Link
                to="/teams"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-bold uppercase tracking-[0.12em] text-[#F4F4F0] transition-colors"
              >
                <span>All Teams & Groups</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            }
          />

          <RevealSection
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            staggerSelector="[data-team-card]"
          >
            {TEAMS.map((team) => (
              <div key={team.id} data-team-card className="flex">
                <div className="w-full flex flex-col [&>article]:flex-1">
                  <TeamCard team={team} />
                </div>
              </div>
            ))}
          </RevealSection>
        </div>
      </section>

      {/* 03. Match Rules Highlights */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="03"
            kicker="Competition Regulations"
            title="100-Point Match Rules"
            subtitle="Continuous Men's Doubles scoring with mandatory opposing-captain eliminations at 25, 50, and 75 points and compulsory full-squad participation."
            accent="orange"
            action={
              <Link
                to="/rules"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C6FF00] text-[#090B0D] text-xs font-extrabold uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors"
              >
                <span>Read Complete Rulebook</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <RulesHighlightsSection />
        </div>
      </section>

      {/* 04. Event Timetable */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="04"
            kicker={TOURNAMENT.date}
            title={SCHEDULE_HEADING}
            subtitle="Crown Tournament Finals run from 6:30 AM to 7:30 AM as a separate morning competition before Relay Tournament 2026 begins at 8:30 AM."
            action={
              <Link
                to="/schedule"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-bold uppercase tracking-[0.12em] text-[#F4F4F0] transition-colors"
              >
                <span>Full Court Schedule</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            }
          />
          <ScheduleTimeline compact />
        </div>
      </section>

      {/* 05. Captain Spotlight */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="05"
            kicker="Tactical Leadership"
            title="Captain Spotlight"
            subtitle="Each captain manages voluntary rally-by-rally substitutions, guarantees full eight-player participation, and selects opposing players for elimination at 25, 50, and 75 points."
          />
          <CaptainSpotlight />
        </div>
      </section>

      {/* 06. Venue */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="06"
            kicker="Championship Arena"
            title="Tournament Venue"
            subtitle="All matches take place across two dedicated Relay courts at Muthooth Badminton Academy."
            action={
              <Link
                to="/venue"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#C6FF00] hover:underline"
              >
                <span>Venue Information</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <VenueSection />
        </div>
      </section>

      {/* 07. Gallery Preview */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="07"
            kicker="Visual Archive"
            title="Arena & Visual Preview"
            subtitle="Design visuals and tournament graphics ahead of 13 December 2026. Match-day photography will be added after the tournament."
            action={
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-bold uppercase tracking-[0.12em] text-[#F4F4F0] transition-colors"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            }
          />
          <GalleryGrid limit={3} />
        </div>
      </section>
    </>
  );
}
