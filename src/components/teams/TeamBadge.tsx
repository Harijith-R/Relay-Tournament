import { Team } from '../../types/tournament';

interface TeamBadgeProps {
  team: Team;
  size?: 'sm' | 'md' | 'lg';
}

export function TeamBadge({ team, size = 'md' }: TeamBadgeProps) {
  const dim = size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';
  const numSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-2xl' : 'text-base';
  const { primaryHex, secondaryHex, pattern } = team.identity;

  return (
    <div
      className={`relative shrink-0 ${dim} flex items-center justify-center border border-[#292E33] overflow-hidden select-none`}
      style={{
        backgroundColor: secondaryHex,
        clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full opacity-35" fill="none">
        {pattern === 'chevron' && (
          <path d="M8 46L32 18L56 46M16 54L32 34L48 54" stroke={primaryHex} strokeWidth="4" />
        )}
        {pattern === 'diagonal' && (
          <>
            <line x1="-10" y1="64" x2="34" y2="-10" stroke={primaryHex} strokeWidth="5" />
            <line x1="20" y1="64" x2="64" y2="-10" stroke={primaryHex} strokeWidth="5" />
          </>
        )}
        {pattern === 'grid' && (
          <>
            <line x1="21" y1="0" x2="21" y2="64" stroke={primaryHex} strokeWidth="2.5" />
            <line x1="43" y1="0" x2="43" y2="64" stroke={primaryHex} strokeWidth="2.5" />
            <line x1="0" y1="32" x2="64" y2="32" stroke={primaryHex} strokeWidth="2.5" />
          </>
        )}
        {pattern === 'crosshair' && (
          <>
            <circle cx="32" cy="32" r="18" stroke={primaryHex} strokeWidth="3" />
            <line x1="32" y1="4" x2="32" y2="60" stroke={primaryHex} strokeWidth="2" />
            <line x1="4" y1="32" x2="60" y2="32" stroke={primaryHex} strokeWidth="2" />
          </>
        )}
        {pattern === 'split' && (
          <polygon points="0,0 64,0 0,64" fill={primaryHex} fillOpacity="0.4" />
        )}
        {pattern === 'bars' && (
          <>
            <rect x="10" y="12" width="8" height="40" fill={primaryHex} />
            <rect x="28" y="12" width="8" height="40" fill={primaryHex} />
            <rect x="46" y="12" width="8" height="40" fill={primaryHex} />
          </>
        )}
      </svg>

      <div
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{ backgroundColor: primaryHex }}
      />

      <span
        className={`relative z-10 font-display font-extrabold tracking-tight tabular-nums ${numSize}`}
        style={{ color: primaryHex }}
      >
        {team.number}
      </span>
    </div>
  );
}
