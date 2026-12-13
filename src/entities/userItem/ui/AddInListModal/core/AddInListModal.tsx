import { STATUS_ICONS } from '@entities/userItem/static/STATUS_ICONS'
import { cn } from '@shared/functions/utility/cn'
import { VerticalButton } from '@shared/ui/Button'

import type { IAddInListModalProps } from '../types/IAddInListModalProps'
import st from './AddInListModal.module.scss'
import { useAddInListModal } from './useAddInListModal'

const AddInListModal = (props: IAddInListModalProps) => {
  const { actions, handleAction, text } = useAddInListModal(props)

  return (
    <div className={st.root}>
      {actions.map((action) => (
        <VerticalButton
          className={cn(st.action, st[`action_${action}`])}
          icon={STATUS_ICONS[action]}
          key={action}
          onClick={() => void handleAction(action)}
          size="big"
        >
          {text.userItem.addInListModal.actions[action]}
        </VerticalButton>
      ))}
    </div>
  )
}

export { AddInListModal }
