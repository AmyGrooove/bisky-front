import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { closeDialog, setDialog } from '@shared/ui/Dialog'

import { AuthModal } from './AuthModal'
import type { IAuthModalProps } from '../types/IAuthModalProps'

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
    title: DICTIONARY.authModal.title,
  })
}

export { openAuthModal }
