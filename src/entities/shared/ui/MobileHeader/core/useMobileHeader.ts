import { useState } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import type { TIconName } from '@shared/ui/Icon'

const useMobileHeader = () => {
  const text = useEntitiesText()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const homeHref = '/'
  const chevron: TIconName = isMenuOpen ? 'chevronUp' : 'chevronDown'

  const handleMenuNavigate = () => {
    setIsMenuOpen(false)
  }

  return {
    chevron,
    handleMenuNavigate,
    handleMenuOpenChange: setIsMenuOpen,
    homeHref,
    isMenuOpen,
    text,
  }
}

export { useMobileHeader }
