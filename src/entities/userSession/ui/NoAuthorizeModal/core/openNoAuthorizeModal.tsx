import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { setDialog } from '@shared/ui/Dialog'

import { NoAuthorizeModal } from './NoAuthorizeModal'
import type { TNoAuthorizeModalProps } from '../types/TNoAuthorizeModalProps'

let dialogKey = 0

const openNoAuthorizeModal = (props: TNoAuthorizeModalProps = {}) => {
  const { onSuccess } = props

  dialogKey += 1

  setDialog({
    content: <NoAuthorizeModal key={dialogKey} onSuccess={onSuccess} />,
    title: DICTIONARY.noAuthorizeModal.title,
  })
}

export { openNoAuthorizeModal }
