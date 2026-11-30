import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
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
      title: ENTITIES_DICTIONARY.item.addInListModal.title,
    })
  }

  const handleAuthorize = () => {
    openNoAuthorizeModal({ onSuccess: showPicker })
  }

  showPicker()
}

export { openAddInListModal }
