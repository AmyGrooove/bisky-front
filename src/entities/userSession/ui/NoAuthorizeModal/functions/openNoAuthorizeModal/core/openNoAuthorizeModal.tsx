import { closeDialog, setDialog } from '@shared/ui/Dialog'

import { NoAuthorizeModal } from '../../../core/NoAuthorizeModal'
import type { INoAuthorizeModalProps } from '../../../types/INoAuthorizeModalProps'

const openNoAuthorizeModal = (props: INoAuthorizeModalProps = {}) => {
  const { onSuccess } = props

  const handleSuccess = () => {
    closeDialog()
    onSuccess?.()
  }

  const dialogKey = crypto.getRandomValues(new Uint32Array(4)).join('-')

  setDialog({
    content: <NoAuthorizeModal key={dialogKey} onSuccess={handleSuccess} />,
    initialFocusSelector: 'input[name="accessCode"]',
  })
}

export { openNoAuthorizeModal }
