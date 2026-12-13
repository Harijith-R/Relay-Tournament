import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HeroSection } from '../components/hero/HeroSection';
import { ChampionBanner } from '../components/results/ChampionBanner';
import { RunnerUpBanner } from '../components/results/RunnerUpBanner';
import { TournamentStatsStrip } from '../components/hero/TournamentStatsStrip';
import { ResultsSection } from '../components/results/ResultsSection';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GroupAllocationSection } from '../components/teams/GroupAllocationSection';
import { TeamCard } from '../components/teams/TeamCard';
import { CaptainSpotlight } from '../components/teams/CaptainSpotlight';
import { RulesHighlightsSection } from '../components/rules/RulesHighlightsSection';
import { ScheduleTimeline } from '../components/schedule/ScheduleTimeline';
import { VenueSection } from '../components/venue/VenueSection';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { OrganisingCommitteeSection } from '../components/about/OrganisingCommitteeSection';
import { RevealSection } from '../components/animations/RevealSection';
import { TEAMS } from '../data/teams';
import { SCHEDULE_HEADING } from '../data/schedule';
import { TOURNAMENT } from '../data/tournament';
import { usePageSeo } from '../lib/seo';

export default function Home() {
  usePageSeo({
    title: 'RELAY TOURNAMENT 2026 | One Court. Six Teams. One Champion.',
    description:
      'Explore Relay Tournament 2026 at Muthooth Badminton Academy. Discover official results, Team Denny championship highlights, six teams, match rules, and timetable.',
  });

  return (
    <>
      <HeroSection />
      <ChampionBanner />
      <RunnerUpBanner />
      <TournamentStatsStrip />

      {/* 01. Official Results & Standings */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="01"
            kicker="Tournament Outcomes · 13 December 2026"
            title="Official Results & Standings"
            subtitle="Team Denny defeated Team Harijith in the Grand Final after emerging from a three-way 2-point tie in Group B via the Organising Committee tie-breaker."
            action={
              <Link
                to="/results"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C6FF00] text-[#090B0D] text-xs font-extrabold uppercase tracking-[0.12em] hover:bg-[#d8ff4d] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Results</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />
          <ResultsSection filter="all" showStandings />
        </div>
      </section>

      {/* 02. Group Allocation & Final Table */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="02"
            kicker="Group Stage Summary"
            title="Group Allocation & Standings"
            subtitle="Six teams divided into Group A and Group B. Each side played the other two teams in its group, with the top team advancing to the Grand Final."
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

      {/* 03. Six-Team Showcase */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="03"
            kicker="Competing Squads"
            title="Six Teams. One Champion."
            subtitle="Explore all six competing squads, their captains, final tournament records, and complete participant lists."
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

      {/* 04. Match Rules Highlights */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="04"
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

      {/* 05. Event Timetable */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="05"
            kicker={TOURNAMENT.date}
            title={SCHEDULE_HEADING}
            subtitle="Crown Tournament Finals ran from 6:30 AM to 7:30 AM as a separate morning competition before Relay Tournament 2026 began at 8:30 AM."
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

      {/* 06. Captain Spotlight */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="06"
            kicker="Tactical Leadership"
            title="Captain Spotlight"
            subtitle="Each captain manages voluntary rally-by-rally substitutions, guarantees full eight-player participation, and selects opposing players for elimination at 25, 50, and 75 points."
          />
          <CaptainSpotlight />
        </div>
      </section>

      {/* 07. Venue */}
      <section className="py-16 sm:py-20 border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="07"
            kicker="Championship Arena"
            title="Tournament Venue"
            subtitle="Matches took place across Court 5 (Group A), Court 3 (Group B), and Court 4 (Grand Final) at Muthooth Badminton Academy."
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

      {/* 08. Gallery Preview */}
      <section className="py-16 sm:py-20 bg-[#0D1014] border-b border-[#292E33]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="08"
            kicker="Visual Archive"
            title="Championship & Team Gallery"
            subtitle="Official Team Denny and Team Harijith photographs from Muthooth Badminton Academy alongside pre-event arena concepts."
            action={
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-bold uppercase tracking-[0.12em] text-[#F4F4F0] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            }
          />
          <GalleryGrid limit={3} />
        </div>
      </section>

      {/* 09. Founder & Organising Committee */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            index="09"
            kicker="Tournament Governance"
            title="Founder & Organising Committee"
            subtitle="Leadership behind RELAY TOURNAMENT 2026 and the Crown & Relay Organising Committee."
            action={
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] text-xs font-bold uppercase tracking-[0.12em] text-[#F4F4F0] transition-colors whitespace-nowrap shrink-0"
              >
                <span>About Tournament</span>
                <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
              </Link>
            }
          />
          <OrganisingCommitteeSection />
        </div>
      </section>
    </>
  );
}
