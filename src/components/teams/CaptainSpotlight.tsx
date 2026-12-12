import { Link } from 'react-router-dom';
import { TEAMS } from '../../data/teams';
import { RevealSection } from '../animations/RevealSection';
import { TeamBadge } from './TeamBadge';

export function CaptainSpotlight() {
  return (
    <RevealSection
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      staggerSelector="[data-captain-card]"
    >
      {TEAMS.map((team) => (
        <Link
          key={team.id}
          to={`/teams/${team.slug}`}
          data-captain-card
          className="group bg-[#15191D] border border-[#292E33] hover:border-[#C6FF00] transition-colors p-5 flex items-center gap-4"
        >
          <TeamBadge team={team} size="md" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A0A6AD]">
              Captain · Group {team.group}
            </div>
            <div className="mt-0.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#F4F4F0] group-hover:text-[#C6FF00] transition-colors truncate">
              {team.captain}
            </div>
            <div className="mt-1 text-xs text-[#777E86] tabular-nums">
              Team {team.number} · {team.totalListed} Listed Participants
            </div>
          </div>
        </Link>
      ))}
    </RevealSection>
  );
}
