import type { TIconName } from '@shared/ui/Icon'
import type { IButtonProps } from '../../../types/IButtonProps'
import type { TButtonColor } from './TButtonColor'

interface IBigButtonProps extends Omit<
  IButtonProps,
  'children' | 'size' | 'variant'
> {
  color?: TButtonColor
  size?: 'small' | 'big'
}

interface IBigButtonIconProps extends IBigButtonProps {
  icon: TIconName

  children?: never
}

interface IBigButtonTextProps extends IBigButtonProps {
  children: string

  icon?: never
}

type TBigButtonProps = IBigButtonIconProps | IBigButtonTextProps

export type { TBigButtonProps }
