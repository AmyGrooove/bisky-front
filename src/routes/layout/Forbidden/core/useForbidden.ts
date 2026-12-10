import { useRouter } from 'next/navigation'

import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

const useForbidden = () => {
  const text = useRoutesText()
  const router = useRouter()

  const handleGoToMainClick = () => {
    router.push('/')
  }

  return {
    handleGoToMainClick,
    text,
  }
}

export { useForbidden }
