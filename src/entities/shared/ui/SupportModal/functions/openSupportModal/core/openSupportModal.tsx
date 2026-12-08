import { setDialog } from '@shared/ui/Dialog'
import { SupportModal } from '../../../core/SupportModal'

const openSupportModal = () => {
  setDialog({
    content: <SupportModal />,
  })
}

export { openSupportModal }
