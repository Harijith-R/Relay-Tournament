import { GroupId, Player, Team } from '../types/tournament';

function getInitials(name: string): string {
  const clean = name.replace(/\(.*?\)/g, '').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function buildSquad(teamPrefix: string, captainName: string, additionalNames: string[]): Player[] {
  const captain: Player = {
    id: `${teamPrefix}-c01`,
    name: captainName,
    initials: getInitials(captainName),
    isCaptain: true,
    squadOrder: 1,
  };

  const additional: Player[] = additionalNames.map((playerName, idx) => {
    const order = idx + 2;
    const slugPart = playerName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    return {
      id: `${teamPrefix}-p${String(order).padStart(2, '0')}-${slugPart}`,
      name: playerName,
      initials: getInitials(playerName),
      isCaptain: false,
      squadOrder: order,
    };
  });

  return [captain, ...additional];
}

export const TEAMS: Team[] = [
  {
    id: 'team-01',
    number: '01',
    slug: 'harijith',
    name: 'HARIJITH',
    captain: 'Harijith',
    group: 'A',
    players: buildSquad('t01', 'Harijith', [
      'Siyad',
      'Balu',
      'Sajith',
      'Jinosh',
      'Hashim',
      'Jibin Mathew',
      'Abhishek',
    ]),
    totalListed: 8,
    officialMatchSize: 8,
    hasPendingOfficialRoster: false,
    identity: {
      primaryHex: '#C6FF00',
      secondaryHex: '#233100',
      pattern: 'chevron',
      colorLabel: 'Volt Lime',
    },
  },
  {
    id: 'team-02',
    number: '02',
    slug: 'nibin',
    name: 'NIBIN',
    captain: 'Nibin',
    group: 'B',
    players: buildSquad('t02', 'Nibin', [
      'Vishnu',
      'Anand John',
      'Santhosh Unni',
      'Anand',
      'Jithesh',
      'Navas',
      'Baicil',
    ]),
    totalListed: 8,
    officialMatchSize: 8,
    hasPendingOfficialRoster: false,
    identity: {
      primaryHex: '#FF5A36',
      secondaryHex: '#3A130A',
      pattern: 'diagonal',
      colorLabel: 'Ember Orange',
    },
  },
  {
    id: 'team-03',
    number: '03',
    slug: 'suchith',
    name: 'SUCHITH',
    captain: 'Suchith',
    group: 'A',
    players: buildSquad('t03', 'Suchith', [
      'Adarsh Unni',
      'Alex',
      'Manzoor',
      'Aneesh',
      'Arun',
      'Upendra',
      'Akhil George',
    ]),
    totalListed: 8,
    officialMatchSize: 8,
    hasPendingOfficialRoster: false,
    identity: {
      primaryHex: '#38BDF8',
      secondaryHex: '#0C2D3F',
      pattern: 'grid',
      colorLabel: 'Ice Cyan',
    },
  },
  {
    id: 'team-04',
    number: '04',
    slug: 'vivek',
    name: 'VIVEK',
    captain: 'Vivek',
    group: 'B',
    players: buildSquad('t04', 'Vivek', [
      'Jinil',
      'Vinod',
      'Goutham',
      'Jibin',
      'Antony David',
      'Mahipal',
      'Manoj (Orange)',
      'Jayan',
    ]),
    totalListed: 9,
    officialMatchSize: 8,
    hasPendingOfficialRoster: true,
    identity: {
      primaryHex: '#F59E0B',
      secondaryHex: '#3B2304',
      pattern: 'crosshair',
      colorLabel: 'Amber Gold',
    },
  },
  {
    id: 'team-05',
    number: '05',
    slug: 'rajiv',
    name: 'RAJIV',
    captain: 'Rajiv',
    group: 'A',
    players: buildSquad('t05', 'Rajiv', [
      'Anush',
      'Lakshmi',
      'Ajas',
      'Binu',
      'Dinesh',
      'Jenson',
      'Vishnu Krishnan',
      'Ullas',
    ]),
    totalListed: 9,
    officialMatchSize: 8,
    hasPendingOfficialRoster: true,
    identity: {
      primaryHex: '#E11D48',
      secondaryHex: '#3A0815',
      pattern: 'split',
      colorLabel: 'Crimson',
    },
  },
  {
    id: 'team-06',
    number: '06',
    slug: 'denny',
    name: 'DENNY',
    captain: 'Denny',
    group: 'B',
    players: buildSquad('t06', 'Denny', [
      'Ajmal',
      'Manoj',
      'Rajesh',
      'Younus',
      'Shafeek',
      'Jolly',
      'Jeevan',
      'Manoj',
    ]),
    totalListed: 9,
    officialMatchSize: 8,
    hasPendingOfficialRoster: true,
    identity: {
      primaryHex: '#10B981',
      secondaryHex: '#062C20',
      pattern: 'bars',
      colorLabel: 'Emerald',
    },
  },
];

export const GROUP_DEFINITIONS: Record<
  GroupId,
  {
    id: GroupId;
    name: string;
    subtitle: string;
    court: 'Court 1' | 'Court 2';
    teamSlugs: Team['slug'][];
  }
> = {
  A: {
    id: 'A',
    name: 'GROUP A',
    subtitle: 'Three-team round robin · Winner qualifies for the Grand Final',
    court: 'Court 1',
    teamSlugs: ['harijith', 'suchith', 'rajiv'],
  },
  B: {
    id: 'B',
    name: 'GROUP B',
    subtitle: 'Three-team round robin · Winner qualifies for the Grand Final',
    court: 'Court 2',
    teamSlugs: ['nibin', 'vivek', 'denny'],
  },
};

export function getTeamsByGroup(group: GroupId): Team[] {
  return TEAMS.filter((team) => team.group === group);
}

export function getTeamBySlug(slug: string | undefined): Team | undefined {
  if (!slug) return undefined;
  return TEAMS.find((team) => team.slug === slug.toLowerCase());
}

export const ROSTER_PENDING_NOTICE = 'Official eight-player match roster awaiting confirmation.';
export const ADDITIONAL_PARTICIPANT_NOTICE =
  'Additional participant – must participate in at least one game during the tournament.';
