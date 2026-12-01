import { isNil } from '@shared/functions/checks/isNil'
import { useState } from 'react'
import { useMenuKeyboard } from '../hooks/useMenuKeyboard'
import type { IMenuProps } from '../types/IMenuProps'
import type { TMenuItem } from '../types/TMenuItem'

const useMenu = (props: IMenuProps) => {
  const {
    align = 'start',
    children,
    className,
    iconPosition = 'start',
    isOpen: isControlledOpen,
    items,
    onOpenChange,
    side = 'bottom',
  } = props

  const [isUncontrolledOpen, setIsUncontrolledOpen] = useState(false)

  const isIconAtEnd = iconPosition === 'end'
  const isOpen = isControlledOpen ?? isUncontrolledOpen

  const handleOpenChange = (isNextOpen: boolean) => {
    if (isNil(isControlledOpen)) {
      setIsUncontrolledOpen(isNextOpen)
    }

    onOpenChange?.(isNextOpen)
  }

  const { resetItemFocus, ...keyboard } = useMenuKeyboard({
    children,
    isOpen,
    items,
    onOpen: () => handleOpenChange(true),
  })

  const handleDropdownOpenChange = (isNextOpen: boolean) => {
    if (isNextOpen) {
      resetItemFocus()
    }

    handleOpenChange(isNextOpen)
  }

  const handleItemSelect = (item: TMenuItem) => {
    const { isCloseOnSelect = true, onSelect } = item

    onSelect?.()

    if (isCloseOnSelect) {
      handleOpenChange(false)
    }
  }

  return {
    align,
    className,
    handleDropdownOpenChange,
    handleItemSelect,
    isIconAtEnd,
    isOpen,
    items,
    keyboard,
    side,
  }
}

export { useMenu }
