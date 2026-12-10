import { useRouter } from 'next/navigation'

import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

const useUnauthorized = () => {
  const text = useRoutesText()
  const router = useRouter()

  const handleAuthorizeClick = () => {}

  const handleGoToMainClick = () => {
    router.push('/')
  }

  return {
    handleAuthorizeClick,
    handleGoToMainClick,
    text,
  }
}

export { useUnauthorized }
