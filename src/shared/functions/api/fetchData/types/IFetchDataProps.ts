import type { TFetchDataQueryValue } from './TFetchDataQueryValue'

interface IFetchDataProps<TResponse = unknown> {
  path: string

  acceptLanguage?: string
  body?: unknown
  credentials?: RequestCredentials
  method?: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT' | 'QUERY'
  query?: Record<string, TFetchDataQueryValue>
  readResponse?: (response: Response) => TResponse | Promise<TResponse>
  signal?: AbortSignal
}

export type { IFetchDataProps }
