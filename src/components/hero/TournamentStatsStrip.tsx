import { TOURNAMENT } from '../../data/tournament';
import { RevealSection } from '../animations/RevealSection';

const STATS = [
  {
    value: '06',
    label: 'Teams',
    detail: 'Two three-team groups',
  },
  {
    value: '06',
    label: 'Captains',
    detail: 'Tactical rotation leads',
  },
  {
    value: '45',
    label: 'Additional Listed Players',
    detail: 'Squad pool across six teams',
  },
  {
    value: String(TOURNAMENT.matchTargetPoints),
    label: 'Points Per Match',
    detail: 'Men’s Doubles relay format',
  },
  {
    value: String(TOURNAMENT.totalListedParticipants),
    label: 'Total Listed Participants',
    detail: 'Includes captains (8 official per match)',
  },
];

export function TournamentStatsStrip() {
  return (
    <section className="bg-[#15191D] border-b border-[#292E33]" aria-label="Tournament Key Figures">
      <RevealSection
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12"
        staggerSelector="[data-stat-cell]"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#292E33]">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              data-stat-cell
              className={`p-5 sm:p-6 border-r border-b border-[#292E33] bg-[#090B0D]/60 ${
                idx === STATS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#C6FF00] tabular-nums leading-none">
                {stat.value}
              </div>
              <div className="mt-2.5 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-[#F4F4F0]">
                {stat.label}
              </div>
              <p className="mt-1 text-xs text-[#A0A6AD] leading-snug">{stat.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-xs text-[#777E86] leading-relaxed">
          Official match rules require eight official players per team per match. Teams with nine listed participants
          must submit their final eight-player match list before competition begins, and the additional participant must
          play at least one game during the tournament.
        </p>
      </RevealSection>
    </section>
  );
}
