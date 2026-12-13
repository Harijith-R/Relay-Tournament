import { GroupId, GroupStanding, MatchResult, Team } from '../types/tournament';
import { getTeamBySlug } from './teams';

export const CHAMPION_SLUG: Team['slug'] = 'denny';
export const RUNNER_UP_SLUG: Team['slug'] = 'harijith';

export const LOTS_ORDER_NOTE =
  'Game 1, Game 2, and Game 3 match order was determined by morning lots. Point scores are omitted.';

export const GROUP_B_TIE_BREAKER_NOTE =
  'Three-way tie at 2 points each (1W–1L). Per official rules, the Organising Committee tie-breaker advanced Team Denny to the Grand Final.';

export const GROUP_A_MATCHES: MatchResult[] = [
  {
    id: 'ga-game-1',
    stage: 'Group A',
    gameLabel: 'Game 1',
    court: 'Court 5',
    team1Slug: 'suchith',
    team2Slug: 'rajiv',
    winnerSlug: 'rajiv',
    officiatingSlug: 'harijith',
  },
  {
    id: 'ga-game-2',
    stage: 'Group A',
    gameLabel: 'Game 2',
    court: 'Court 5',
    team1Slug: 'harijith',
    team2Slug: 'suchith',
    winnerSlug: 'harijith',
    officiatingSlug: 'rajiv',
  },
  {
    id: 'ga-game-3',
    stage: 'Group A',
    gameLabel: 'Game 3',
    court: 'Court 5',
    team1Slug: 'harijith',
    team2Slug: 'rajiv',
    winnerSlug: 'harijith',
    officiatingSlug: 'suchith',
  },
];

export const GROUP_B_MATCHES: MatchResult[] = [
  {
    id: 'gb-game-1',
    stage: 'Group B',
    gameLabel: 'Game 1',
    court: 'Court 3',
    team1Slug: 'nibin',
    team2Slug: 'vivek',
    winnerSlug: 'vivek',
    officiatingSlug: 'denny',
  },
  {
    id: 'gb-game-2',
    stage: 'Group B',
    gameLabel: 'Game 2',
    court: 'Court 3',
    team1Slug: 'nibin',
    team2Slug: 'denny',
    winnerSlug: 'nibin',
    officiatingSlug: 'vivek',
  },
  {
    id: 'gb-game-3',
    stage: 'Group B',
    gameLabel: 'Game 3',
    court: 'Court 3',
    team1Slug: 'vivek',
    team2Slug: 'denny',
    winnerSlug: 'denny',
    officiatingSlug: 'nibin',
  },
];

export const GRAND_FINAL_MATCH: MatchResult = {
  id: 'grand-final',
  stage: 'Grand Final',
  gameLabel: 'Grand Final',
  court: 'Court 4',
  team1Slug: 'harijith',
  team2Slug: 'denny',
  winnerSlug: 'denny',
  note: 'RELAY TOURNAMENT 2026 CHAMPIONS!',
};

export const GROUP_STANDINGS: Record<GroupId, GroupStanding[]> = {
  A: [
    {
      teamSlug: 'harijith',
      rankLabel: '01',
      played: 2,
      wins: 2,
      losses: 0,
      points: 4,
      qualifiedForFinal: true,
      isTied: false,
      statusNote: 'Group A Winner · Grand Finalist',
    },
    {
      teamSlug: 'rajiv',
      rankLabel: '02',
      played: 2,
      wins: 1,
      losses: 1,
      points: 2,
      qualifiedForFinal: false,
      isTied: false,
      statusNote: 'Group Stage · 1W – 1L',
    },
    {
      teamSlug: 'suchith',
      rankLabel: '03',
      played: 2,
      wins: 0,
      losses: 2,
      points: 0,
      qualifiedForFinal: false,
      isTied: false,
      statusNote: 'Group Stage · 0W – 2L',
    },
  ],
  B: [
    {
      teamSlug: 'denny',
      rankLabel: 'T-1',
      played: 2,
      wins: 1,
      losses: 1,
      points: 2,
      qualifiedForFinal: true,
      isTied: true,
      statusNote: 'Finalist via Committee Tie-Breaker',
    },
    {
      teamSlug: 'nibin',
      rankLabel: 'T-1',
      played: 2,
      wins: 1,
      losses: 1,
      points: 2,
      qualifiedForFinal: false,
      isTied: true,
      statusNote: '2-Point Tie · Group Stage',
    },
    {
      teamSlug: 'vivek',
      rankLabel: 'T-1',
      played: 2,
      wins: 1,
      losses: 1,
      points: 2,
      qualifiedForFinal: false,
      isTied: true,
      statusNote: '2-Point Tie · Group Stage',
    },
  ],
};

export const ALL_MATCHES: MatchResult[] = [...GROUP_A_MATCHES, ...GROUP_B_MATCHES, GRAND_FINAL_MATCH];

export interface TeamOutcome {
  standing: GroupStanding;
  honourLabel: 'RELAY TOURNAMENT 2026 CHAMPIONS' | 'Grand Finalist (Runner-Up)' | 'Group Stage';
  matches: MatchResult[];
}

export function getTeamOutcome(slug: Team['slug']): TeamOutcome {
  const team = getTeamBySlug(slug)!;
  const standing = GROUP_STANDINGS[team.group].find((s) => s.teamSlug === slug)!;
  const matches = ALL_MATCHES.filter((m) => m.team1Slug === slug || m.team2Slug === slug);

  let honourLabel: TeamOutcome['honourLabel'] = 'Group Stage';
  if (slug === CHAMPION_SLUG) {
    honourLabel = 'RELAY TOURNAMENT 2026 CHAMPIONS';
  } else if (slug === RUNNER_UP_SLUG) {
    honourLabel = 'Grand Finalist (Runner-Up)';
  }

  return {
    standing,
    honourLabel,
    matches,
  };
}
