import { isNil } from '@shared/functions/checks/isNil'

const ENV = {
  API_URL: process.env.API_URL ?? 'http://localhost:3000',
  NEXT_PUBLIC_API_URL:
    process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000',
  SITE_URL:
    isNil(process.env.SITE_URL) || process.env.SITE_URL.trim() === ''
      ? 'http://localhost:3001'
      : process.env.SITE_URL.trim(),
} as const

export { ENV }
