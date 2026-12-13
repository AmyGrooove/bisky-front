import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Button } from '../../../core/Button'
import st from './VerticalButton.module.scss'
import { useVerticalButton } from './useVerticalButton'
import type { IVerticalButtonProps } from '../types/IVerticalButtonProps'

const VerticalButton = (props: IVerticalButtonProps) => {
  const { buttonProps, children, className, icon, iconText, size } =
    useVerticalButton(props)

  return (
    <Button
      {...buttonProps}
      className={cn(st.root, st[`root_size_${size}`], className)}
    >
      <span className={st.content}>
        <span className={st.iconRow}>
          <Icon name={icon} />
          {!isNil(iconText) && <span>{iconText}</span>}
        </span>
        {children}
      </span>
    </Button>
  )
}

export { VerticalButton }
