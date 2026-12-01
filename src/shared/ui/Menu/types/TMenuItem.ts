import type { TIconName } from '@shared/ui/Icon'

interface IMenuItemBase {
  label: string

  icon?: TIconName
  isActive?: boolean
  isCloseOnSelect?: boolean
}

interface IMenuActionItem extends IMenuItemBase {
  onSelect: () => void

  href?: never
  isDisabled?: boolean
}

interface IMenuLinkItem extends IMenuItemBase {
  href: string

  isDisabled?: never
  onSelect?: never
}

type TMenuItem = IMenuActionItem | IMenuLinkItem

export type { TMenuItem }
