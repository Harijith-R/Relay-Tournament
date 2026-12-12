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
  court: 'Court 1' | 'Court 2';
  group: GroupId | 'A vs B';
  matchLabel: string;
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
  drawPendingNotice?: string;
  activities?: string[];
  courts?: CourtAssignment[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Arena' | 'Action' | 'Equipment' | 'Court Blueprint';
  imageUrl?: string;
  aspect: 'wide' | 'tall' | 'standard';
  isPlaceholderVisual: boolean;
  visualCode?: string;
}
