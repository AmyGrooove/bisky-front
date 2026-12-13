import type { TIconName } from '@shared/ui/Icon'
import type { IButtonProps } from '../../../types/IButtonProps'

interface IVerticalButtonProps extends Omit<
  IButtonProps,
  'children' | 'size' | 'variant'
> {
  icon: TIconName
  children: string

  iconText?: string
  size?: 'small' | 'big'
}

export type { IVerticalButtonProps }
