import { isNil } from '@shared/functions/checks/isNil'
import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { IUseMenuKeyboardProps } from '../types/IUseMenuKeyboardProps'

const useMenuKeyboard = (props: IUseMenuKeyboardProps) => {
  const { isOpen, items, onOpen } = props
  const [activeIndex, setActiveIndex] = useState<number>()

  const enabledIndexes = items.flatMap((item, index) =>
    item.isDisabled === true ? [] : [index],
  )
  const tabIndexItem =
    !isNil(activeIndex) && enabledIndexes.includes(activeIndex)
      ? activeIndex
      : enabledIndexes.at(0)

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    const { currentTarget, key, target } = event

    if (
      isOpen ||
      event.defaultPrevented ||
      !(target instanceof Node) ||
      !currentTarget.contains(target) ||
      (key !== 'ArrowDown' && key !== 'ArrowUp')
    ) {
      return
    }

    event.preventDefault()
    setActiveIndex(enabledIndexes.at(key === 'ArrowDown' ? 0 : -1))
    onOpen()
  }

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const { currentTarget, key } = event

    if (
      key !== 'ArrowDown' &&
      key !== 'ArrowUp' &&
      key !== 'Home' &&
      key !== 'End'
    ) {
      return
    }

    const menuItems = Array.from(
      currentTarget.querySelectorAll<HTMLElement>('button:enabled, a[href]'),
    )

    if (menuItems.length === 0) {
      return
    }

    const focusIndex = menuItems.findIndex(
      (item) => item === currentTarget.ownerDocument.activeElement,
    )
    const nextIndexes = {
      ArrowDown: (focusIndex + 1) % menuItems.length,
      ArrowUp: focusIndex <= 0 ? -1 : focusIndex - 1,
      Home: 0,
      End: -1,
    }

    event.preventDefault()
    menuItems.at(nextIndexes[key])?.focus()
  }

  const resetItemFocus = () => {
    setActiveIndex(undefined)
  }

  return {
    handleItemFocus: setActiveIndex,
    handleMenuKeyDown,
    handleTriggerKeyDown,
    resetItemFocus,
    tabIndexItem,
  }
}

export { useMenuKeyboard }
