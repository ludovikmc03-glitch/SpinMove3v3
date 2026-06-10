let tournament = {
  id: 'tournament-001',
  name: 'SpinMove3v3 Championship',
  status: 'active',
  matches: [],
  standings: [],
  groups: [],
  bracket: {}
}

export function initializeTournament() {
  tournament = {
    id: 'tournament-001',
    name: 'SpinMove3v3 Championship',
    status: 'active',
    matches: [
      {
        id: 'match-001',
        team1: { name: 'Team Alpha', logo: '🅰️', score: 24 },
        team2: { name: 'Team Beta', logo: '🅱️', score: 18 },
        status: 'live',
        quarter: 2,
        gameTime: '5:32',
        time: '20:00'
      },
      {
        id: 'match-002',
        team1: { name: 'Team Gamma', logo: '🅰️', score: 15 },
        team2: { name: 'Team Delta', logo: '🅱️', score: 12 },
        status: 'upcoming',
        quarter: 0,
        gameTime: '0:00',
        time: '22:00'
      },
      {
        id: 'match-003',
        team1: { name: 'Team Epsilon', logo: '🅰️', score: 32 },
        team2: { name: 'Team Zeta', logo: '🅱️', score: 28 },
        status: 'finished',
        quarter: 4,
        gameTime: '10:00',
        time: '18:00'
      }
    ],
    standings: [
      { id: 'team-001', name: 'Team Alpha', played: 5, wins: 4, losses: 1, points: 24 },
      { id: 'team-002', name: 'Team Epsilon', played: 5, wins: 4, losses: 1, points: 23 },
      { id: 'team-003', name: 'Team Beta', played: 5, wins: 3, losses: 2, points: 21 },
      { id: 'team-004', name: 'Team Gamma', played: 5, wins: 2, losses: 3, points: 18 },
      { id: 'team-005', name: 'Team Delta', played: 5, wins: 1, losses: 4, points: 14 },
      { id: 'team-006', name: 'Team Zeta', played: 5, wins: 1, losses: 4, points: 13 }
    ],
    groups: [
      {
        id: 'group-A',
        name: 'Girone A',
        teams: [
          { id: 'team-001', name: 'Team Alpha', played: 3, wins: 3, losses: 0, points: 9 },
          { id: 'team-002', name: 'Team Beta', played: 3, wins: 1, losses: 2, points: 5 },
          { id: 'team-003', name: 'Team Gamma', played: 3, wins: 1, losses: 2, points: 4 }
        ]
      },
      {
        id: 'group-B',
        name: 'Girone B',
        teams: [
          { id: 'team-004', name: 'Team Delta', played: 3, wins: 2, losses: 1, points: 7 },
          { id: 'team-005', name: 'Team Epsilon', played: 3, wins: 2, losses: 1, points: 6 },
          { id: 'team-006', name: 'Team Zeta', played: 3, wins: 1, losses: 2, points: 4 }
        ]
      }
    ],
    bracket: {
      round1: [
        { team1: 'Team Alpha', team2: 'Team Gamma' },
        { team1: 'Team Epsilon', team2: 'Team Zeta' }
      ],
      round2: [
        { team1: 'Team Alpha', team2: '?' }
      ],
      final: {
        team1: '?',
        team2: '?'
      }
    }
  }

  console.log('✅ Tournament initialized with sample data')
}

export function getFullTournament() {
  return tournament
}

export function updateMatch(matchId, data) {
  const match = tournament.matches.find(m => m.id === matchId)
  if (!match) throw new Error('Match not found')

  Object.assign(match, data)
  return match
}

export function updateTeamScore(matchId, teamNumber, score) {
  const match = tournament.matches.find(m => m.id === matchId)
  if (!match) throw new Error('Match not found')

  if (teamNumber === 1) {
    match.team1.score = score
  } else {
    match.team2.score = score
  }

  return match
}