import { useState } from 'react'
import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import type { TIconName } from '@shared/ui/Icon'

const useMobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { home: homeLabel } = ENTITIES_DICTIONARY.mobileHeader
  const chevron: TIconName = isMenuOpen ? 'chevronUp' : 'chevronDown'

  const handleMenuNavigate = () => {
    setIsMenuOpen(false)
  }

  return {
    chevron,
    handleMenuNavigate,
    handleMenuOpenChange: setIsMenuOpen,
    homeLabel,
    isMenuOpen,
  }
}

export { useMobileHeader }
