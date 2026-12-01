import type { IMenuProps } from '../../../types/IMenuProps'

interface IUseMenuKeyboardProps extends Pick<IMenuProps, 'children' | 'items'> {
  isOpen: boolean
  onOpen: () => void
}

export type { IUseMenuKeyboardProps }
