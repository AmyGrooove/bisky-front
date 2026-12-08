import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { setDialog } from '@shared/ui/Dialog'
import { SupportModal } from '../../../core/SupportModal'

const openSupportModal = () => {
  const text = getEntitiesText()

  setDialog({
    title: text.noAuthorizeModal.actions.support,
    content: <SupportModal />,
  })
}

export { openSupportModal }
