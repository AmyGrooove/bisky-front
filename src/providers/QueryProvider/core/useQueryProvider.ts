import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { getSharedText } from '@shared/hooks/useSharedText/functions/getSharedText'

import { QUERY_DEFAULT_OPTIONS } from '../static/QUERY_DEFAULT_OPTIONS'
import type { IQueryProviderProps } from '../types/IQueryProviderProps'

const useQueryProvider = (props: IQueryProviderProps) => {
  const { children } = props

  const [queryClient] = useState(() => {
    return new QueryClient({
      defaultOptions: QUERY_DEFAULT_OPTIONS,
      mutationCache: new MutationCache({
        onError: (error) => {
          console.error(getSharedText().queryErrors.mutation, error)
        },
      }),
      queryCache: new QueryCache({
        onError: (error) => {
          console.error(getSharedText().queryErrors.query, error)
        },
      }),
    })
  })

  return {
    queryClient,
    children,
  }
}

export { useQueryProvider }
