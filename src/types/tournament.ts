export type GroupId = 'A' | 'B';

export interface Player {
  id: string;
  name: string;
  initials: string;
  isCaptain: boolean;
  squadOrder: number;
}

export interface TeamIdentity {
  primaryHex: string;
  secondaryHex: string;
  pattern: 'chevron' | 'diagonal' | 'grid' | 'crosshair' | 'split' | 'bars';
  colorLabel: string;
}

export interface Team {
  id: string;
  number: string;
  slug: 'harijith' | 'nibin' | 'suchith' | 'vivek' | 'rajiv' | 'denny';
  name: string;
  captain: string;
  group: GroupId;
  players: Player[];
  totalListed: number;
  officialMatchSize: number;
  hasPendingOfficialRoster: boolean;
  identity: TeamIdentity;
}

export interface MatchResult {
  id: string;
  stage: 'Group A' | 'Group B' | 'Grand Final';
  gameLabel: string;
  court: 'Court 3' | 'Court 4' | 'Court 5';
  team1Slug: Team['slug'];
  team2Slug: Team['slug'];
  winnerSlug: Team['slug'];
  officiatingSlug?: Team['slug'];
  note?: string;
}

export interface GroupStanding {
  teamSlug: Team['slug'];
  rankLabel: string;
  played: number;
  wins: number;
  losses: number;
  points: number;
  qualifiedForFinal: boolean;
  isTied: boolean;
  statusNote: string;
}

export interface TournamentMeta {
  officialName: string;
  shortBrand: string;
  mainTagline: string;
  secondaryTagline: string;
  date: string;
  isoDate: string;
  venue: string;
  mapsUrl: string;
  format: string;
  courtsCount: number;
  teamsCount: number;
  captainsCount: number;
  additionalListedPlayersCount: number;
  totalListedParticipants: number;
  matchTargetPoints: number;
  eliminationMilestones: number[];
  officialRosterSize: number;
  organiserAttribution: string;
  sisterEventName: string;
}

export interface LeadershipMember {
  id: string;
  number?: string;
  name: string;
  initials: string;
  title: 'Founder' | 'Organising Committee';
}

export interface RuleSection {
  id: string;
  code: string;
  title: string;
  summary: string;
  points: string[];
  highlight?: string;
}

export type ScheduleCategory = 'crown' | 'relay-briefing' | 'relay-group' | 'relay-break' | 'relay-final' | 'hospitality';

export interface CourtAssignment {
  court: 'Court 3' | 'Court 4' | 'Court 5';
  group: GroupId | 'A vs B';
  matchLabel: string;
  winnerLabel?: string;
  officiating?: string;
}

export interface ScheduleSlot {
  id: string;
  timeRange: string;
  startTime: string;
  title: string;
  competition: 'CROWN TOURNAMENT' | 'RELAY TOURNAMENT 2026';
  category: ScheduleCategory;
  roundLabel?: string;
  description: string;
  statusNotice?: string;
  activities?: string[];
  courts?: CourtAssignment[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Team Photos' | 'Arena' | 'Action' | 'Equipment' | 'Court Blueprint';
  imageUrl?: string;
  aspect: 'wide' | 'tall' | 'standard';
  isPlaceholderVisual: boolean;
  visualCode?: string;
}
