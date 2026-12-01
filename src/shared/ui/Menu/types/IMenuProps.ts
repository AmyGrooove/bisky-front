import type { TDropdownAlign, TDropdownSide } from '@shared/ui/Dropdown'
import type { ReactElement } from 'react'
import type { TMenuItem } from './TMenuItem'

interface IMenuProps {
  children: ReactElement
  items: readonly TMenuItem[]

  align?: TDropdownAlign
  className?: string
  iconPosition?: 'start' | 'end'
  isOpen?: boolean
  onOpenChange?: (isOpen: boolean) => void
  side?: TDropdownSide
}

export type { IMenuProps }
