import { isNil } from '@shared/functions/checks/isNil'
import { cloneElement, isValidElement, useState } from 'react'
import type { ComponentProps, KeyboardEvent } from 'react'
import type { IUseMenuKeyboardProps } from '../types/IUseMenuKeyboardProps'

const useMenuKeyboard = (props: IUseMenuKeyboardProps) => {
  const { children, isOpen, items, onOpen } = props
  const [activeIndex, setActiveIndex] = useState<number>()

  const trigger =
    isValidElement<ComponentProps<'button'>>(children) &&
    children.type === 'button'
      ? cloneElement(children, { tabIndex: -1 })
      : children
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
    const focusIndex = menuItems.findIndex(
      (item) => item === currentTarget.ownerDocument.activeElement,
    )
    const lastIndex = menuItems.length - 1
    const nextIndexes = {
      ArrowDown: focusIndex === lastIndex ? 0 : focusIndex + 1,
      ArrowUp: focusIndex <= 0 ? lastIndex : focusIndex - 1,
      Home: 0,
      End: lastIndex,
    }

    if (lastIndex >= 0) {
      event.preventDefault()
      menuItems.at(nextIndexes[key])?.focus()
    }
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
    trigger,
  }
}

export { useMenuKeyboard }
