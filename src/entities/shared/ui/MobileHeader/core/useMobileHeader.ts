import { useState } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useViewportType } from '@shared/hooks/useViewportType'

const useMobileHeader = () => {
  const text = useEntitiesText()
  const viewport = useViewportType()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (viewport === 'desktop' && isMenuOpen) {
    setIsMenuOpen(false)
  }

  const handleMenuNavigate = () => {
    setIsMenuOpen(false)
  }

  return {
    handleMenuNavigate,
    handleMenuOpenChange: setIsMenuOpen,
    isMenuOpen,
    text,
  }
}

export { useMobileHeader }
