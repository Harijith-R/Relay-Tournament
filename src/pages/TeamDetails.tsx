import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldAlert } from 'lucide-react';
import {
  ADDITIONAL_PARTICIPANT_NOTICE,
  ROSTER_PENDING_NOTICE,
  TEAMS,
  getTeamBySlug,
} from '../data/teams';
import { TeamBadge } from '../components/teams/TeamBadge';
import { PlayerAvatar } from '../components/players/PlayerAvatar';
import { usePageSeo } from '../lib/seo';
import NotFound from './NotFound';

export default function TeamDetails() {
  const { slug } = useParams<{ slug: string }>();
  const team = getTeamBySlug(slug);

  usePageSeo({
    title: team
      ? `Team ${team.number} — ${team.name} | RELAY TOURNAMENT 2026`
      : 'Team Not Found | RELAY TOURNAMENT 2026',
    description: team
      ? `Official roster and captain profile for Team ${team.number} (${team.name}) in Group ${team.group} at RELAY TOURNAMENT 2026.`
      : 'Requested team profile was not found.',
  });

  if (!team) {
    return <NotFound />;
  }

  const captain = team.players.find((p) => p.isCaptain)!;
  const additionalPlayers = team.players.filter((p) => !p.isCaptain);
  const currentIdx = TEAMS.findIndex((t) => t.id === team.id);
  const prevTeam = TEAMS[(currentIdx - 1 + TEAMS.length) % TEAMS.length];
  const nextTeam = TEAMS[(currentIdx + 1) % TEAMS.length];

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            to="/teams"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#A0A6AD] hover:text-[#C6FF00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Six Teams</span>
          </Link>
        </div>

        {/* Team Header Banner */}
        <section className="bg-[#15191D] border border-[#292E33]">
          <div
            className="h-1 w-full"
            style={{ backgroundColor: team.identity.primaryHex }}
            aria-hidden="true"
          />
          <div className="p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-start sm:items-center gap-5 sm:gap-6">
              <TeamBadge team={team} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-[#A0A6AD]">
                  <span style={{ color: team.identity.primaryHex }}>Team {team.number}</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span>Group {team.group}</span>
                  <span aria-hidden="true" className="text-[#777E86]">·</span>
                  <span>{team.group === 'A' ? 'Court 1 Stage' : 'Court 2 Stage'}</span>
                </div>
                <h1 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#F4F4F0] leading-none">
                  {team.name}
                </h1>
                <p className="mt-2 text-sm text-[#A0A6AD]">
                  Captain: <span className="text-[#F4F4F0] font-semibold">{team.captain}</span> · Provisional visual
                  identity ({team.identity.colorLabel})
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#292E33]">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#777E86]">Listed Total</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold text-[#F4F4F0] tabular-nums">
                  {team.totalListed}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#777E86]">Match Slots</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold text-[#C6FF00] tabular-nums">
                  {team.officialMatchSize}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#777E86]">Roster Status</dt>
                <dd className="mt-1 text-xs font-bold uppercase tracking-wider text-[#F4F4F0]">
                  {team.hasPendingOfficialRoster ? 'Awaiting 8-Player List' : '8 Official Confirmed'}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Pending Official 8-Player Notice for 9-participant squads */}
        {team.hasPendingOfficialRoster && (
          <section
            className="bg-[#15191D] border border-[#FF5A36]/60 p-5 sm:p-6 flex items-start gap-4"
            aria-label="Official match roster status"
          >
            <ShieldAlert className="w-5 h-5 text-[#FF5A36] shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="font-display text-xl font-extrabold uppercase tracking-wide text-[#F4F4F0]">
                {ROSTER_PENDING_NOTICE}
              </h2>
              <p className="text-sm text-[#A0A6AD] leading-relaxed">
                This squad currently lists {team.totalListed} participants including the captain. In accordance with
                official RELAY TOURNAMENT 2026 rules, the final eight-player match roster will be submitted prior to
                play without pre-assigning any individual as reserve on this list.
              </p>
              <p className="text-sm font-medium text-[#FF5A36]">{ADDITIONAL_PARTICIPANT_NOTICE}</p>
            </div>
          </section>
        )}

        {/* Captain & Complete Roster */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
              Captain Profile
            </h2>
            <div className="bg-[#15191D] border border-[#292E33] p-6 space-y-5">
              <div className="flex items-center gap-4">
                <PlayerAvatar player={captain} accentHex={team.identity.primaryHex} />
                <div>
                  <div
                    className="text-[11px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: team.identity.primaryHex }}
                  >
                    Team Captain · Squad #01
                  </div>
                  <div className="font-display text-3xl font-extrabold uppercase text-[#F4F4F0]">
                    {captain.name}
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#292E33] text-sm text-[#A0A6AD] space-y-2">
                <p>Leads on-court pair rotations and voluntary rally-by-rally substitutions for Team {team.number}.</p>
                <p>
                  Selects opposing players for mandatory eliminations at 25, 50, and 75 points during Group {team.group}{' '}
                  matches.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0]">
                Complete Listed Squad ({team.totalListed} Participants)
              </h2>
              <span className="text-xs text-[#A0A6AD]">
                Includes Captain + {additionalPlayers.length} Additional Listed Players
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {team.players.map((player) => (
                <div
                  key={player.id}
                  className="bg-[#15191D] border border-[#292E33] p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <PlayerAvatar player={player} accentHex={team.identity.primaryHex} />
                    <div className="min-w-0">
                      <div className="font-display text-xl font-bold uppercase tracking-tight text-[#F4F4F0] truncate">
                        {player.name}
                      </div>
                      <div className="text-xs text-[#A0A6AD]">
                        {player.isCaptain ? 'Captain · Official Roster Member' : 'Listed Squad Participant'}
                      </div>
                    </div>
                  </div>
                  <span className="font-display text-lg font-bold text-[#777E86] tabular-nums shrink-0">
                    #{String(player.squadOrder).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Next / Previous Team Navigation */}
        <nav
          className="pt-8 border-t border-[#292E33] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
          aria-label="Adjacent teams"
        >
          <Link
            to={`/teams/${prevTeam.slug}`}
            className="flex items-center gap-3 px-5 py-4 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#C6FF00]" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Previous Team</div>
              <div className="font-display text-lg font-bold uppercase text-[#F4F4F0]">
                Team {prevTeam.number} — {prevTeam.name}
              </div>
            </div>
          </Link>

          <Link
            to={`/teams/${nextTeam.slug}`}
            className="flex items-center justify-between sm:justify-end gap-3 px-5 py-4 bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] transition-colors text-left sm:text-right"
          >
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#777E86]">Next Team</div>
              <div className="font-display text-lg font-bold uppercase text-[#F4F4F0]">
                Team {nextTeam.number} — {nextTeam.name}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#C6FF00]" />
          </Link>
        </nav>
      </div>
    </div>
  );
}
