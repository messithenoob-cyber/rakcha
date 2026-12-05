export const GAME_IDS = [
  'tala3ni',
  'a9na3ni',
  't7al7iz',
  'mouch-kifi',
  '3awed',
  'ey-walla-le',
] as const

export type GameId = (typeof GAME_IDS)[number]

export type GameDefinition = {
  id: GameId
  name: string
  tagline: string
  rules: string
  accent: string
}

export type UserProfile = {
  uid: string
  username: string
  usernameLower: string
  email: string | null
  phoneNumber: string | null
  photoURL: string | null
  totalPoints: number
  gamePoints: Record<GameId, number>
  clanId: string | null
  createdAt?: unknown
  updatedAt?: unknown
  lastSeenAt?: unknown
}

export type GameCard = {
  id: string
  gameId: GameId
  prompt: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  active: boolean
  createdBy: string
  createdAt?: unknown
}

export type RoomStatus = 'waiting' | 'playing' | 'finished'

export type Room = {
  id: string
  code: string
  gameId: GameId
  hostId: string
  memberIds: string[]
  status: RoomStatus
  round: number
  currentCardId: string | null
  createdAt?: unknown
  updatedAt?: unknown
}

export type Clan = {
  id: string
  name: string
  code: string
  ownerId: string
  memberIds: string[]
  maxMembers: number
  totalPoints: number
  createdAt?: unknown
  updatedAt?: unknown
}

export type Battle = {
  id: string
  type: 'user' | 'clan'
  gameId: GameId
  participantIds: string[]
  scores: Record<string, number>
  status: 'waiting' | 'active' | 'finished'
  createdAt?: unknown
  updatedAt?: unknown
}
