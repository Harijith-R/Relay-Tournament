import { useState } from 'react';
import { ResultsFilter, ResultsSection } from '../components/results/ResultsSection';
import { ChampionBanner } from '../components/results/ChampionBanner';
import { RunnerUpBanner } from '../components/results/RunnerUpBanner';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TOURNAMENT } from '../data/tournament';
import { usePageSeo } from '../lib/seo';

export default function Results() {
  const [filter, setFilter] = useState<ResultsFilter>('all');

  usePageSeo({
    title: 'Official Results & Standings | RELAY TOURNAMENT 2026',
    description:
      'Official match winners, Group A and Group B standings, and Grand Final championship results for RELAY TOURNAMENT 2026.',
  });

  return (
    <>
      <ChampionBanner />
      <RunnerUpBanner />

      <div className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            index="01"
            kicker={`${TOURNAMENT.date} · ${TOURNAMENT.venue}`}
            title="Official Results & Standings"
            subtitle="Complete match winners across Group A (Court 5), Group B (Court 3), and the 100-point Grand Final (Court 4). Group-stage match order was determined by morning lots."
            action={
              <div
                className="inline-flex flex-wrap items-center bg-[#15191D] border border-[#292E33] p-1"
                role="group"
                aria-label="Filter tournament results"
              >
                {[
                  { key: 'all', label: 'All Results' },
                  { key: 'final', label: 'Grand Final' },
                  { key: 'A', label: 'Group A' },
                  { key: 'B', label: 'Group B' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key as ResultsFilter)}
                    className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                      filter === tab.key
                        ? 'bg-[#C6FF00] text-[#090B0D]'
                        : 'text-[#A0A6AD] hover:text-[#F4F4F0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            }
          />

          <ResultsSection filter={filter} showStandings />
        </div>
      </div>
    </>
  );
}
