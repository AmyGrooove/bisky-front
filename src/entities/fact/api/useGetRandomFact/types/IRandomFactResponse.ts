interface IRandomFactAuthor {
  userId: string
  username: string
  displayName: string
  avatarUrl: string | null
}

interface IRandomFactResponse {
  factId: string
  text: string
  author: IRandomFactAuthor | null
}

export type { IRandomFactResponse }
