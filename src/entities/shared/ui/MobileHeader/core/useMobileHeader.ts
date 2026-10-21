import { useState } from 'react'
import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import type { TIconName } from '@shared/ui/Icon'

const useMobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { home: homeLabel } = DICTIONARY.mobileHeader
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
