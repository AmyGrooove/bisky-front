import type { TLibraryStatus } from '../../../types/TLibraryStatus'
import type { TUserItemStatus } from '../../../types/TUserItemStatus'

interface IAddInListModalProps {
  itemId: string
  currentStatus: TUserItemStatus | null

  onStatusChange?: (status: TLibraryStatus | null) => void
}

export type { IAddInListModalProps }
