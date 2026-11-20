interface IUserProfileStatusCounts {
  planned: number
  inProgress: number
  onHold: number
  completed: number
  dropped: number
}

interface IUserProfileSummary {
  statusCounts: IUserProfileStatusCounts
  favoritesCount: number
}

interface IUserProfileResponse {
  userId: string
  username: string
  displayName: string
  avatarUrl: string | null
  createdAt: string
  lastOnlineAt: string | null
  role: 'user' | 'admin'
  summary: IUserProfileSummary
}

export type { IUserProfileResponse }
