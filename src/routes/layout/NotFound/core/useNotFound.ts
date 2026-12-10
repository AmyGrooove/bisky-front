import { useRouter } from 'next/navigation'

import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

const useNotFound = () => {
  const text = useRoutesText()
  const router = useRouter()

  const handleGoToDefaultClick = () => {
    router.push('/')
  }

  return {
    handleGoToDefaultClick,
    text,
  }
}

export { useNotFound }
