import { RuleSection } from '../types/tournament';

export const RULE_HIGHLIGHTS = [
  { label: 'Match Target', value: '100 POINTS', detail: 'Continuous accumulation from 0–0' },
  { label: 'Elimination Milestones', value: '25 / 50 / 75', detail: 'Opposing captain eliminates one active player' },
  { label: 'On-Court Presence', value: '2 PLAYERS', detail: 'Two players from each team on court at all times' },
  { label: 'Official Participation', value: '8 PLAYERS', detail: 'All eight official members must play before 100' },
  { label: 'Yellow Category Floor', value: '5 POINTS MIN', detail: 'Mandatory minimum per match regardless of elimination' },
];

export const RULE_SECTIONS: RuleSection[] = [
  {
    id: 'format',
    code: '01',
    title: 'Tournament Format',
    summary: 'Six teams competing in a 100-point Men’s Doubles relay format.',
    points: [
      'Total Teams: 6.',
      'Team Size: 8 official players per team, including captain.',
      'Teams with 9 listed participants must submit a final list of 8 official players.',
      'The player left out must play at least one game during the tournament.',
      "Format: Men's Doubles – 100 points.",
    ],
  },
  {
    id: 'group-allocation',
    code: '02',
    title: 'Group Allocation & Points',
    summary: 'Two three-team groups play round-robin fixtures to determine the Grand Finalists.',
    points: [
      'Group A: Harijith, Suchith, Rajiv.',
      'Group B: Nibin, Vivek, Denny.',
      'Each group has three teams. Every team plays the other two teams in its group.',
      'The top team from each group qualifies for the Grand Final.',
      'Group points: Win earns 2 points; Loss earns 0 points.',
      'In case of a tie, the organising committee will decide the tie-breaker.',
    ],
  },
  {
    id: 'match-rules',
    code: '03',
    title: 'Match Rules',
    summary: 'Continuous 100-point scoring with strict two-player court occupancy.',
    highlight: '100 POINTS TO WIN',
    points: [
      'Each match starts at 0–0.',
      'Two players from each team must always be on court.',
      'Points accumulate continuously.',
      'The first team to reach 100 points wins, subject to participation rules.',
    ],
  },
  {
    id: 'mandatory-elimination',
    code: '04',
    title: 'Mandatory Elimination',
    summary: 'Tactical forced removals executed by the opposing captain at fixed score checkpoints.',
    highlight: '25 / 50 / 75 POINTS',
    points: [
      'The opposing captain MUST eliminate one of the two active players at 25 points, 50 points, and 75 points.',
      'The opposing captain decides which player to eliminate.',
      'The affected team must immediately bring in a replacement who has not previously played in that match.',
      'Eliminated players cannot return.',
      "Elimination is mandatory, irrespective of the player's playing time.",
    ],
  },
  {
    id: 'substitutions',
    code: '05',
    title: 'Substitution Rules',
    summary: 'Captains retain tactical rotation control between rallies alongside mandatory checkpoints.',
    points: [
      'Captains can voluntarily substitute players after any rally.',
      'Two players from each team must always be on court.',
      'Eliminated players cannot return to the same match.',
      'Voluntary substitutions do not count as mandatory eliminations.',
    ],
  },
  {
    id: 'participation',
    code: '06',
    title: 'Mandatory Player Participation',
    summary: 'Every official squad member must step onto the court before the 100th point.',
    highlight: 'YELLOW CATEGORY: MIN 5 POINTS',
    points: [
      'All 8 official team members MUST participate in every match before their team reaches 100 points.',
      'No minimum playing points apply to players other than Yellow category players.',
      'Every Yellow category player MUST play a minimum of 5 points in every match.',
      'The 5-point minimum applies regardless of elimination milestones.',
      'Teams failing to meet participation requirements will forfeit the match, and the opposing team will be declared the winner.',
    ],
  },
  {
    id: 'finals',
    code: '07',
    title: 'Finals',
    summary: 'One decisive 100-point championship showdown between Group A and Group B winners.',
    highlight: 'RELAY TOURNAMENT 2026 CHAMPIONS!',
    points: [
      'Group A winner plays Group B winner.',
      'The same 100-point match rules apply.',
      'The winner will be crowned: RELAY TOURNAMENT 2026 CHAMPIONS!',
    ],
  },
  {
    id: 'general',
    code: '08',
    title: 'General Rules',
    summary: 'Captain accountability, fair play, and committee governance.',
    points: [
      'Captains are responsible for player rotations and participation.',
      'Opposing captains control mandatory eliminations.',
      'Fair play and sportsmanship are expected.',
      'The organising committee will resolve any situations not covered by these rules.',
    ],
  },
];

export const CLOSING_STATEMENT =
  "LET'S PLAY FAIR, PLAY HARD AND MAKE RELAY TOURNAMENT 2026 A GREAT SUCCESS!";
