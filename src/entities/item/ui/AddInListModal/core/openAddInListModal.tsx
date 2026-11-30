import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { setDialog } from '@shared/ui/Dialog'

import { AddInListModal } from './AddInListModal'
import type { IOpenAddInListModalProps } from '../types/IAddInListModalProps'

const openAddInListModal = (props: IOpenAddInListModalProps) => {
  const { data } = props
  const { itemId } = data

  const showPicker = () => {
    setDialog({
      content: (
        <AddInListModal key={itemId} {...props} onAuthorize={handleAuthorize} />
      ),
      title: getEntitiesText().item.addInListModal.title,
    })
  }

  const handleAuthorize = () => {
    openNoAuthorizeModal({ onSuccess: showPicker })
  }

  showPicker()
}

export { openAddInListModal }
