import { useState } from 'react'
import type { TIconName } from '@shared/ui/Icon'

const useMobileHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const chevron: TIconName = isMenuOpen ? 'chevronUp' : 'chevronDown'

  const handleMenuNavigate = () => {
    setIsMenuOpen(false)
  }

  return {
    chevron,
    handleMenuNavigate,
    handleMenuOpenChange: setIsMenuOpen,
    isMenuOpen,
  }
}

export { useMobileHeader }
