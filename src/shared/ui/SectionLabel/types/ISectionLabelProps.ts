import type { TIconName } from '@shared/ui/Icon'
import type { TMenuItem } from '@shared/ui/Menu'

interface ISectionLabelProps {
  children: string

  className?: string
  icon?: TIconName
  items?: readonly TMenuItem[]
  onBack?: () => void
}

export type { ISectionLabelProps }
