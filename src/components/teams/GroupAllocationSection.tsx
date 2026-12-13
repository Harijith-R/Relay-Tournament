import { Link } from 'react-router-dom';
import { GROUP_DEFINITIONS, getTeamBySlug } from '../../data/teams';
import { CHAMPION_SLUG, GROUP_B_TIE_BREAKER_NOTE, GROUP_STANDINGS } from '../../data/results';
import { GroupId } from '../../types/tournament';
import { TeamBadge } from './TeamBadge';
import { RevealSection } from '../animations/RevealSection';

export function GroupAllocationSection() {
  const groups: GroupId[] = ['A', 'B'];

  return (
    <RevealSection className="grid grid-cols-1 lg:grid-cols-2 gap-6" staggerSelector="[data-group-panel]">
      {groups.map((groupId) => {
        const groupInfo = GROUP_DEFINITIONS[groupId];
        const standings = GROUP_STANDINGS[groupId];
        const accentHex = groupId === 'A' ? '#C6FF00' : '#FF5A36';

        return (
          <div
            key={groupId}
            data-group-panel
            className="bg-[#15191D] border border-[#292E33] flex flex-col"
          >
            <div className="h-[3px] w-full" style={{ backgroundColor: accentHex }} aria-hidden="true" />
            <div className="p-6 border-b border-[#292E33] flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
                  <span style={{ color: accentHex }}>{groupInfo.court}</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span>Round Robin</span>
                </div>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                  {groupInfo.name}
                </h3>
              </div>
              <span className="text-xs text-[#A0A6AD]">Top team qualifies for Grand Final</span>
            </div>

            <div className="divide-y divide-[#292E33]">
              {standings.map((row) => {
                const team = getTeamBySlug(row.teamSlug)!;
                const isChamp = team.slug === CHAMPION_SLUG;

                return (
                  <Link
                    key={team.id}
                    to={`/teams/${team.slug}`}
                    className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-[#090B0D]/60 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <TeamBadge team={team} size="sm" />
                      <div className="min-w-0">
                        <div className="font-display text-xl font-bold uppercase tracking-tight text-[#F4F4F0] truncate">
                          {team.name}
                        </div>
                        <div className="text-xs text-[#A0A6AD]">
                          Captain: {team.captain} ·{' '}
                          <span className={row.qualifiedForFinal ? 'text-[#C6FF00] font-semibold' : ''}>
                            {isChamp ? '2026 Champion' : row.statusNote}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-display text-xl font-extrabold text-[#C6FF00] tabular-nums">
                        {row.points} PTS
                      </div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#A0A6AD] tabular-nums">
                        {row.wins}W – {row.losses}L
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            <div className="mt-auto px-6 py-4 bg-[#090B0D]/70 border-t border-[#292E33] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A0A6AD]">
              {groupId === 'B' ? (
                <span>{GROUP_B_TIE_BREAKER_NOTE}</span>
              ) : (
                <>
                  <span>Win: 2 points · Loss: 0 points</span>
                  <span>Group A Winner: Team Harijith (4 pts)</span>
                </>
              )}
            </div>
          </div>
        );
      })}
    </RevealSection>
  );
}
