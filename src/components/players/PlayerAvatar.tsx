import { Player } from '../../types/tournament';

interface PlayerAvatarProps {
  player: Player;
  accentHex: string;
}

export function PlayerAvatar({ player, accentHex }: PlayerAvatarProps) {
  return (
    <div
      className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#292E33] bg-[#090B0D] font-display font-bold text-sm tracking-wider uppercase"
      style={{
        borderColor: player.isCaptain ? accentHex : '#292E33',
        color: player.isCaptain ? accentHex : '#F4F4F0',
      }}
      aria-hidden="true"
    >
      {player.initials}
    </div>
  );
}
