import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import {
  GRAND_FINAL_MATCH,
  GROUP_A_MATCHES,
  GROUP_B_MATCHES,
  GROUP_B_TIE_BREAKER_NOTE,
  GROUP_STANDINGS,
  LOTS_ORDER_NOTE,
} from '../../data/results';
import { getTeamBySlug } from '../../data/teams';
import { GroupId, MatchResult } from '../../types/tournament';
import { TeamBadge } from '../teams/TeamBadge';
import { RevealSection } from '../animations/RevealSection';

export type ResultsFilter = 'all' | 'final' | 'A' | 'B';

interface ResultsSectionProps {
  filter?: ResultsFilter;
  showStandings?: boolean;
}

function MatchRowCard({ match }: { match: MatchResult }) {
  const team1 = getTeamBySlug(match.team1Slug)!;
  const team2 = getTeamBySlug(match.team2Slug)!;
  const winner = getTeamBySlug(match.winnerSlug)!;
  const officiating = match.officiatingSlug ? getTeamBySlug(match.officiatingSlug) : undefined;
  const isFinal = match.stage === 'Grand Final';

  return (
    <article className="bg-[#15191D] border border-[#292E33] flex flex-col">
      <div
        className="h-[2px] w-full"
        style={{ backgroundColor: isFinal ? '#FF5A36' : match.stage === 'Group A' ? '#C6FF00' : '#FF5A36' }}
        aria-hidden="true"
      />
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A6AD]">
          <span>
            {match.stage} · {match.gameLabel}
          </span>
          <span className="text-[#777E86]">{match.court}</span>
        </div>

        <div className="space-y-2.5 py-2">
          {[team1, team2].map((side) => {
            const isWinner = side.slug === winner.slug;
            return (
              <Link
                key={side.id}
                to={`/teams/${side.slug}`}
                className={`flex items-center justify-between gap-3 p-3 border transition-colors ${
                  isWinner
                    ? 'bg-[#090B0D] border-[#C6FF00]/60'
                    : 'bg-[#090B0D]/50 border-[#292E33] hover:border-[#F4F4F0]/40'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <TeamBadge team={side} size="sm" />
                  <div className="min-w-0">
                    <div className="font-display text-xl font-extrabold uppercase tracking-tight text-[#F4F4F0] truncate">
                      {side.name}
                    </div>
                    <div className="text-[11px] text-[#777E86] tabular-nums">Team {side.number}</div>
                  </div>
                </div>
                <span
                  className={`text-xs font-bold uppercase tracking-[0.12em] shrink-0 ${
                    isWinner ? 'text-[#C6FF00]' : 'text-[#777E86]'
                  }`}
                >
                  {isWinner ? (isFinal ? 'Champion' : 'Winner') : 'Played'}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="pt-3 border-t border-[#292E33] flex flex-wrap items-center justify-between gap-2 text-xs text-[#A0A6AD]">
          <span>
            Winner: <strong className="text-[#F4F4F0] font-semibold">{winner.name}</strong>
          </span>
          {officiating ? (
            <span className="text-[#777E86]">Officiating: {officiating.name}</span>
          ) : (
            <span className="text-[#FF5A36] font-semibold">100-Point Grand Final</span>
          )}
        </div>
      </div>
    </article>
  );
}

function StandingsPanel({ group }: { group: GroupId }) {
  const rows = GROUP_STANDINGS[group];
  const accentHex = group === 'A' ? '#C6FF00' : '#FF5A36';

  return (
    <div className="bg-[#15191D] border border-[#292E33] flex flex-col">
      <div className="h-[3px] w-full" style={{ backgroundColor: accentHex }} aria-hidden="true" />
      <div className="p-5 sm:p-6 border-b border-[#292E33] flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.14em]" style={{ color: accentHex }}>
            {group === 'A' ? 'Court 5 · Standings' : 'Court 3 · Standings'}
          </div>
          <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
            Group {group} Standings
          </h3>
        </div>
        <span className="text-xs text-[#A0A6AD]">Win: 2 pts · Loss: 0 pts</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#292E33] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#777E86]">
              <th className="py-3 px-5">Pos</th>
              <th className="py-3 px-3">Team</th>
              <th className="py-3 px-3 text-right tabular-nums">P</th>
              <th className="py-3 px-3 text-right tabular-nums">W</th>
              <th className="py-3 px-3 text-right tabular-nums">L</th>
              <th className="py-3 px-5 text-right tabular-nums">PTS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#292E33]">
            {rows.map((row) => {
              const team = getTeamBySlug(row.teamSlug)!;
              return (
                <tr key={row.teamSlug} className="hover:bg-[#090B0D]/60 transition-colors">
                  <td className="py-4 px-5 font-display text-lg font-extrabold tabular-nums text-[#A0A6AD]">
                    {row.rankLabel}
                  </td>
                  <td className="py-4 px-3">
                    <Link to={`/teams/${team.slug}`} className="flex items-center gap-3 group">
                      <TeamBadge team={team} size="sm" />
                      <div className="min-w-0">
                        <div className="font-display text-xl font-bold uppercase text-[#F4F4F0] group-hover:text-[#C6FF00] transition-colors">
                          {team.name}
                        </div>
                        <div
                          className={`text-xs ${
                            row.qualifiedForFinal ? 'text-[#C6FF00] font-semibold' : 'text-[#777E86]'
                          }`}
                        >
                          {row.statusNote}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="py-4 px-3 text-right text-sm text-[#A0A6AD] tabular-nums">{row.played}</td>
                  <td className="py-4 px-3 text-right text-sm font-semibold text-[#F4F4F0] tabular-nums">
                    {row.wins}
                  </td>
                  <td className="py-4 px-3 text-right text-sm text-[#A0A6AD] tabular-nums">{row.losses}</td>
                  <td className="py-4 px-5 text-right font-display text-2xl font-extrabold text-[#C6FF00] tabular-nums">
                    {row.points}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-auto px-5 py-4 bg-[#090B0D]/70 border-t border-[#292E33] text-xs text-[#A0A6AD] leading-relaxed">
        {group === 'B'
          ? GROUP_B_TIE_BREAKER_NOTE
          : 'Team Harijith finished undefeated (4 pts) to qualify directly from Group A.'}
      </div>
    </div>
  );
}

export function ResultsSection({ filter = 'all', showStandings = true }: ResultsSectionProps) {
  const showFinal = filter === 'all' || filter === 'final';
  const showGroupA = filter === 'all' || filter === 'A';
  const showGroupB = filter === 'all' || filter === 'B';

  const finalTeam1 = getTeamBySlug(GRAND_FINAL_MATCH.team1Slug)!;
  const finalTeam2 = getTeamBySlug(GRAND_FINAL_MATCH.team2Slug)!;
  const champion = getTeamBySlug(GRAND_FINAL_MATCH.winnerSlug)!;

  return (
    <div className="space-y-10">
      {/* Grand Final Highlight */}
      {showFinal && (
        <RevealSection>
          <div className="bg-[#15191D] border border-[#292E33]">
            <div
              className="h-[3px] w-full"
              style={{ background: 'linear-gradient(90deg, #C6FF00 0%, #FF5A36 100%)' }}
              aria-hidden="true"
            />
            <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#FF5A36]">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>Grand Final · Court 4 · 100-Point Match</span>
                </div>
                <h3 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                  {finalTeam1.name} vs {finalTeam2.name}
                </h3>
                <p className="text-sm text-[#A0A6AD]">
                  Winner: <strong className="text-[#C6FF00] font-semibold">Team {champion.name}</strong> —{' '}
                  {GRAND_FINAL_MATCH.note}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 shrink-0">
                {[finalTeam1, finalTeam2].map((finalist) => {
                  const isChamp = finalist.slug === champion.slug;
                  return (
                    <Link
                      key={finalist.id}
                      to={`/teams/${finalist.slug}`}
                      className={`p-4 border flex items-center gap-3.5 transition-colors ${
                        isChamp
                          ? 'bg-[#090B0D] border-[#C6FF00]'
                          : 'bg-[#090B0D]/60 border-[#292E33] hover:border-[#F4F4F0]/50'
                      }`}
                    >
                      <TeamBadge team={finalist} size="sm" />
                      <div>
                        <div className="font-display text-xl font-extrabold uppercase text-[#F4F4F0]">
                          {finalist.name}
                        </div>
                        <div
                          className={`text-[11px] font-bold uppercase tracking-wider ${
                            isChamp ? 'text-[#C6FF00]' : 'text-[#A0A6AD]'
                          }`}
                        >
                          {isChamp ? 'Champion' : 'Runner-Up'}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </RevealSection>
      )}

      {/* Group Standings */}
      {showStandings && (showGroupA || showGroupB) && (
        <RevealSection
          className={`grid grid-cols-1 ${showGroupA && showGroupB ? 'lg:grid-cols-2' : ''} gap-6`}
        >
          {showGroupA && <StandingsPanel group="A" />}
          {showGroupB && <StandingsPanel group="B" />}
        </RevealSection>
      )}

      {/* Fixture-by-Fixture Match Cards */}
      {(showGroupA || showGroupB) && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A0A6AD] pb-3 border-b border-[#292E33]">
            <span>{LOTS_ORDER_NOTE}</span>
            <span>Third team in each group officiated every group fixture.</span>
          </div>

          {showGroupA && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                Group A Fixtures — Court 5
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {GROUP_A_MATCHES.map((m) => (
                  <MatchRowCard key={m.id} match={m} />
                ))}
              </div>
            </div>
          )}

          {showGroupB && (
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                Group B Fixtures — Court 3
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {GROUP_B_MATCHES.map((m) => (
                  <MatchRowCard key={m.id} match={m} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
