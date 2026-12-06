import { closeDialog, setDialog } from '@shared/ui/Dialog'

import { AuthModal } from '../../../core/AuthModal'
import type { IAuthModalProps } from '../../../types/IAuthModalProps'

let dialogKey = 0

const openAuthModal = (props: IAuthModalProps = {}) => {
  const { onSuccess } = props

  const handleSuccess = () => {
    closeDialog()
    onSuccess?.()
  }

  dialogKey += 1

  setDialog({
    content: <AuthModal key={dialogKey} onSuccess={handleSuccess} />,
    variant: 'compact',
  })
}

export { openAuthModal }
