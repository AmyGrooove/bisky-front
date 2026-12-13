import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Button } from '../../../core/Button'
import st from './BigButton.module.scss'
import { useBigButton } from './useBigButton'
import type { TBigButtonProps } from '../types/TBigButtonProps'

const BigButton = (props: TBigButtonProps) => {
  const { buttonProps, children, className, color, icon, size } =
    useBigButton(props)

  return (
    <Button
      {...buttonProps}
      className={cn(st.root, st[`root_size_${size}`], className, {
        [st.root_accent]: color === 'accent',
      })}
    >
      {isNil(icon) ? children : <Icon name={icon} />}
    </Button>
  )
}

export { BigButton }
