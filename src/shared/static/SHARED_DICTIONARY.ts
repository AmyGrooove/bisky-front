const SHARED_DICTIONARY = {
  brand: { name: 'Bisky' },
  common: {
    close: 'Закрыть',
    dateNotSpecified: 'Не указана',
  },
  apiErrors: {
    urlNotConfigured: (key: string) => `${key} is not configured`,
    networkError: (status: number) => `Network error: ${status}`,
  },
  queryErrors: {
    mutation: 'React Query mutation error',
    query: 'React Query query error',
  },
} as const

export { SHARED_DICTIONARY }
