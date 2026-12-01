import type { IDropdownProps } from '../types/IDropdownProps'

const useDropdown = (props: IDropdownProps) => {
  const {
    align = 'center',
    children,
    className,
    content,
    isDisabled = false,
    isOpen,
    onOpenChange,
    side = 'bottom',
  } = props

  const isButtonTrigger = children.type === 'button'

  const handleOpenChange = (isNextOpen: boolean) => {
    onOpenChange?.(isNextOpen)
  }

  return {
    align,
    children,
    className,
    content,
    handleOpenChange,
    isButtonTrigger,
    isDisabled,
    isOpen,
    side,
  }
}

export { useDropdown }
