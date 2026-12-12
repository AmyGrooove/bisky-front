import type { IWhoamiResponse } from '@entities/user/api/useGetWhoami'

const ACCOUNT = {
  user: {
    userId: '000000000000000000000002',
    username: 'demo_user',
    displayName: 'Пользователь',
    avatarUrl: null,
    role: 'user',
    language: 'ru',
  },
  session: {
    sessionId: '000000000000000000000003',
    country: 'ru',
    expiresAt: '2099-01-01T00:00:00.000Z',
  },
} satisfies IWhoamiResponse

export { ACCOUNT }
