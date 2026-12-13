import { LeadershipMember, TournamentMeta } from '../types/tournament';

export const TOURNAMENT: TournamentMeta = {
  officialName: 'RELAY TOURNAMENT 2026',
  shortBrand: 'RELAY 2026',
  mainTagline: 'ONE COURT. SIX TEAMS. ONE CHAMPION.',
  secondaryTagline: 'EARN YOUR GLORY.',
  date: '13 December 2026',
  isoDate: '2026-12-13',
  venue: 'Muthooth Badminton Academy',
  mapsUrl: 'https://maps.app.goo.gl/53EBTmCYEYxgDy8f8',
  format: "Men's Doubles – 100-point team matches",
  courtsCount: 2,
  teamsCount: 6,
  captainsCount: 6,
  additionalListedPlayersCount: 45,
  totalListedParticipants: 51,
  matchTargetPoints: 100,
  eliminationMilestones: [25, 50, 75],
  officialRosterSize: 8,
  organiserAttribution: 'Organising Committee – Crown & Relay Tournament 2026',
  sisterEventName: 'Crown Tournament',
};

export const TOURNAMENT_FOUNDER: LeadershipMember = {
  id: 'founder-binu',
  name: 'Binu',
  initials: 'B',
  title: 'Founder',
};

export const ORGANISING_COMMITTEE: LeadershipMember[] = [
  {
    id: 'committee-harijith',
    number: '01',
    name: 'Harijith',
    initials: 'H',
    title: 'Organising Committee',
  },
  {
    id: 'committee-ajas',
    number: '02',
    name: 'Ajas',
    initials: 'A',
    title: 'Organising Committee',
  },
  {
    id: 'committee-siyad',
    number: '03',
    name: 'Siyad',
    initials: 'S',
    title: 'Organising Committee',
  },
];

export const HERO_IMAGE_URL = '/src/assets/images/hero_badminton_smash_1797056841939.jpg';
export const ARENA_IMAGE_URL = '/src/assets/images/arena_court_wide_1797056842691.jpg';
export const SHUTTLECOCK_IMAGE_URL = '/src/assets/images/shuttlecock_closeup_1797056842844.jpg';
export const RACKET_IMAGE_URL = '/src/assets/images/racket_detail_action_1797056842446.jpg';
export const OG_BANNER_IMAGE_URL = '/src/assets/images/relay_og_banner_1797056844570.jpg';
export const DENNY_TEAM_PHOTO = '/assets/aistudio/Denny_1d4e0b6e.jpeg';
export const HARIJITH_TEAM_PHOTO = '/assets/aistudio/Harijith_1b6740e6.jpeg';
