import { useRequireAuthorization } from '@entities/userSession/hooks/useRequireAuthorization'
import { setDialog } from '@shared/ui/Dialog'

import { AddInListModal } from '../../../core/AddInListModal'
import type { IAddInListModalProps } from '../../../types/IAddInListModalProps'

const useOpenAddInListModal = () => {
  const { requireAuthorization } = useRequireAuthorization()

  const openAddInListModal = (props: IAddInListModalProps) => {
    void requireAuthorization(() => {
      const dialogKey = crypto.getRandomValues(new Uint32Array(4)).join('-')

      setDialog({
        content: <AddInListModal key={dialogKey} {...props} />,
      })
    })
  }

  return openAddInListModal
}

export { useOpenAddInListModal }
