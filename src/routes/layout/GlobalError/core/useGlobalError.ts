import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { ROUTES_DICTIONARY } from '@routes/shared/static/ROUTES_DICTIONARY'

import type { IGlobalErrorProps } from '../types/IGlobalErrorProps'

const useGlobalError = (props: IGlobalErrorProps) => {
  const { error, reset } = props

  const router = useRouter()

  const handleReloadPageClick = () => {
    reset()
  }

  const handleGoToMainClick = () => {
    router.push('/')
  }

  useEffect(() => {
    console.error(ROUTES_DICTIONARY.errors.unhandledApplication, error)
  }, [error])

  return {
    handleGoToMainClick,
    handleReloadPageClick,
  }
}

export { useGlobalError }
