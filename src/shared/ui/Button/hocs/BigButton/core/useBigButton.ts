import type { TBigButtonProps } from '../types/TBigButtonProps'

const useBigButton = (props: TBigButtonProps) => {
  const {
    children,
    className,
    color = 'default',
    icon,
    size = 'small',
    ...buttonProps
  } = props

  return { buttonProps, children, className, color, icon, size }
}

export { useBigButton }
