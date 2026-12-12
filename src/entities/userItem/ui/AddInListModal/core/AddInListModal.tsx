import { STATUS_ICONS } from '@entities/userItem/static/STATUS_ICONS'
import { cn } from '@shared/functions/utility/cn'
import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'

import type { IAddInListModalProps } from '../types/IAddInListModalProps'
import st from './AddInListModal.module.scss'
import { useAddInListModal } from './useAddInListModal'

const AddInListModal = (props: IAddInListModalProps) => {
  const { actions, handleAction, text } = useAddInListModal(props)

  return (
    <div className={st.root}>
      {actions.map((action) => (
        <Button
          className={cn(st.action, st[`action_${action}`])}
          key={action}
          onClick={() => void handleAction(action)}
          variant="ghost"
        >
          <span className={st.actionContent}>
            <Icon name={STATUS_ICONS[action]} size={36} />
            <Text className={st.actionLabel} render={<span />}>
              {text.userItem.addInListModal.actions[action]}
            </Text>
          </span>
        </Button>
      ))}
    </div>
  )
}

export { AddInListModal }
