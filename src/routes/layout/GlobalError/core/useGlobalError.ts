import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

import type { IGlobalErrorProps } from '../types/IGlobalErrorProps'

const useGlobalError = (props: IGlobalErrorProps) => {
  const { error, reset } = props

  const text = useRoutesText()

  const router = useRouter()

  const handleReloadPageClick = () => {
    reset()
  }

  const handleGoToMainClick = () => {
    router.push('/')
  }

  useEffect(() => {
    console.error(text.errors.unhandledApplication, error)
  }, [error, text.errors.unhandledApplication])

  return {
    handleGoToMainClick,
    handleReloadPageClick,
    text,
  }
}

export { useGlobalError }
