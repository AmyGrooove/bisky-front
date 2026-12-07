import { closeDialog, setDialog } from '@shared/ui/Dialog'

import { AuthModal } from '../../../core/AuthModal'
import type { IAuthModalProps } from '../../../types/IAuthModalProps'

const openAuthModal = (props: IAuthModalProps = {}) => {
  const { onSuccess } = props

  const handleSuccess = () => {
    closeDialog()
    onSuccess?.()
  }

  const dialogKey = crypto.getRandomValues(new Uint32Array(4)).join('-')

  setDialog({
    content: <AuthModal key={dialogKey} onSuccess={handleSuccess} />,
    initialFocusSelector: 'input[name="username"]',
  })
}

export { openAuthModal }
