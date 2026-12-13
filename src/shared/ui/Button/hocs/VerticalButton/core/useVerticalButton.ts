import type { IVerticalButtonProps } from '../types/IVerticalButtonProps'

const useVerticalButton = (props: IVerticalButtonProps) => {
  const {
    children,
    className,
    icon,
    iconText,
    size = 'small',
    ...buttonProps
  } = props

  return { buttonProps, children, className, icon, iconText, size }
}

export { useVerticalButton }
