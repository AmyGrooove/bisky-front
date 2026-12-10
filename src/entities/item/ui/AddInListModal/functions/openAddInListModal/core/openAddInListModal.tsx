import { openNoAuthorizeModal } from '@entities/userSession/ui/NoAuthorizeModal'
import { setDialog } from '@shared/ui/Dialog'

import { AddInListModal } from '../../../core/AddInListModal'
import type { IOpenAddInListModalProps } from '../types/IOpenAddInListModalProps'

const openAddInListModal = (props: IOpenAddInListModalProps) => {
  const { isGuest, ...pickerProps } = props

  const showPicker = () => {
    const dialogKey = crypto.getRandomValues(new Uint32Array(4)).join('-')

    setDialog({
      content: (
        <AddInListModal
          key={dialogKey}
          {...pickerProps}
          onAuthorize={handleAuthorize}
        />
      ),
    })
  }

  const handleAuthorize = () => {
    openNoAuthorizeModal({ onSuccess: showPicker })
  }

  if (isGuest === true) {
    handleAuthorize()
    return
  }

  showPicker()
}

export { openAddInListModal }
