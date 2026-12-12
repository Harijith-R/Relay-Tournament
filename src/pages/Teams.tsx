import { useState } from 'react';
import { GROUP_DEFINITIONS, getTeamsByGroup } from '../data/teams';
import { TOURNAMENT } from '../data/tournament';
import { GroupId } from '../types/tournament';
import { TeamCard } from '../components/teams/TeamCard';
import { SectionHeader } from '../components/ui/SectionHeader';
import { usePageSeo } from '../lib/seo';

export default function Teams() {
  const [groupFilter, setGroupFilter] = useState<'ALL' | GroupId>('ALL');

  usePageSeo({
    title: 'Teams & Groups | RELAY TOURNAMENT 2026',
    description:
      'Explore all six competing squads across Group A and Group B for RELAY TOURNAMENT 2026 at Muthooth Badminton Academy.',
  });

  const groupsToRender: GroupId[] = groupFilter === 'ALL' ? ['A', 'B'] : [groupFilter];

  return (
    <div className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          index="01"
          kicker="Official Squad Directory"
          title="Six Teams & Group Allocation"
          subtitle="Six teams, six captains, and 45 additional listed players totaling 51 listed participants. Select a team to inspect the complete player list and roster confirmation status."
          action={
            <div
              className="inline-flex items-center bg-[#15191D] border border-[#292E33] p-1"
              role="group"
              aria-label="Filter teams by group"
            >
              {(['ALL', 'A', 'B'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGroupFilter(tab)}
                  className={`px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-colors ${
                    groupFilter === tab
                      ? 'bg-[#C6FF00] text-[#090B0D]'
                      : 'text-[#A0A6AD] hover:text-[#F4F4F0]'
                  }`}
                >
                  {tab === 'ALL' ? 'All Teams' : `Group ${tab}`}
                </button>
              ))}
            </div>
          }
        />

        {/* Participant Summary Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#292E33] bg-[#15191D]">
          {[
            { val: '06', label: 'Teams' },
            { val: '06', label: 'Captains' },
            { val: String(TOURNAMENT.additionalListedPlayersCount), label: 'Additional Listed Players' },
            { val: String(TOURNAMENT.totalListedParticipants), label: 'Total Listed Participants' },
          ].map((item) => (
            <div key={item.label} className="p-5 border-r border-b border-[#292E33]">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#C6FF00] tabular-nums">
                {item.val}
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.12em] text-[#A0A6AD] font-semibold">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-[#777E86]">
          Note: Provisional team identity colours are visual design identifiers only and do not represent official
          team nicknames. Official match play requires 8 official players per team.
        </p>

        {/* Groups */}
        <div className="space-y-16">
          {groupsToRender.map((groupId) => {
            const def = GROUP_DEFINITIONS[groupId];
            const teams = getTeamsByGroup(groupId);
            const groupColor = groupId === 'A' ? '#C6FF00' : '#FF5A36';

            return (
              <section key={groupId} aria-labelledby={`group-${groupId}-heading`} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#292E33]">
                  <div>
                    <div
                      className="text-xs font-bold uppercase tracking-[0.16em]"
                      style={{ color: groupColor }}
                    >
                      {def.court} · Three-Team Round Robin
                    </div>
                    <h2
                      id={`group-${groupId}-heading`}
                      className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-[#F4F4F0]"
                    >
                      {def.name}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A0A6AD]">{def.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {teams.map((team) => (
                    <TeamCard key={team.id} team={team} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
