import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Team } from '../../types/tournament';
import { getTeamOutcome } from '../../data/results';
import { TeamBadge } from './TeamBadge';

interface TeamCardProps {
  team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  const previewPlayers = team.players.filter((p) => !p.isCaptain).slice(0, 5);
  const remainingCount = team.players.length - 1 - previewPlayers.length;
  const { standing, honourLabel } = getTeamOutcome(team.slug);

  const footerLabel =
    honourLabel === 'RELAY TOURNAMENT 2026 CHAMPIONS'
      ? `Champion · ${standing.wins}W–${standing.losses}L (${standing.points} PTS)`
      : honourLabel === 'Grand Finalist (Runner-Up)'
        ? `Grand Finalist · ${standing.wins}W–${standing.losses}L (${standing.points} PTS)`
        : `Group ${team.group} · ${standing.wins}W–${standing.losses}L (${standing.points} PTS)`;

  return (
    <article className="group relative bg-[#15191D] border border-[#292E33] hover:border-[#F4F4F0]/50 transition-colors duration-200 flex flex-col">
      {/* Provisional Identity Top Bar */}
      <div
        className="h-[3px] w-full transition-opacity duration-200"
        style={{ backgroundColor: team.identity.primaryHex }}
        aria-hidden="true"
      />

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#A0A6AD] mb-2">
              <span className="tabular-nums text-[#F4F4F0]">Team {team.number}</span>
              <span aria-hidden="true" className="text-[#777E86]">·</span>
              <span>Group {team.group}</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-none">
              {team.name}
            </h3>
          </div>
          <TeamBadge team={team} size="md" />
        </div>

        <dl className="mt-5 pt-5 border-t border-[#292E33] grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[#777E86]">Captain</dt>
            <dd className="mt-0.5 font-semibold text-[#F4F4F0]">{team.captain}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-wider text-[#777E86]">Listed Squad</dt>
            <dd className="mt-0.5 font-semibold text-[#F4F4F0] tabular-nums">
              {team.totalListed} Participants
            </dd>
          </div>
        </dl>

        <div className="mt-5 pt-4 border-t border-[#292E33] flex-1">
          <div className="text-[11px] uppercase tracking-wider text-[#777E86] mb-2">
            Roster Preview
          </div>
          <p className="text-sm text-[#A0A6AD] leading-relaxed">
            {previewPlayers.map((p) => p.name).join(' · ')}
            {remainingCount > 0 ? ` · +${remainingCount} more` : ''}
          </p>

          {team.hasPendingOfficialRoster && (
            <p className="mt-3 text-xs text-[#FF5A36] font-medium leading-snug">
              Official eight-player match roster awaiting confirmation.
            </p>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-[#292E33] flex items-center justify-between gap-2">
          <span
            className={`text-xs font-semibold tabular-nums ${
              honourLabel === 'RELAY TOURNAMENT 2026 CHAMPIONS'
                ? 'text-[#C6FF00]'
                : honourLabel === 'Grand Finalist (Runner-Up)'
                  ? 'text-[#FF5A36]'
                  : 'text-[#777E86]'
            }`}
          >
            {footerLabel}
          </span>
          <Link
            to={`/teams/${team.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#C6FF00] group-hover:underline whitespace-nowrap shrink-0"
          >
            <span>View Team</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
