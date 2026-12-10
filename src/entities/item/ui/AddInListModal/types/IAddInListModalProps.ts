import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IAddInListModalProps {
  data: Pick<IItemNormalized, 'itemId'>
  onAuthorize: () => void

  excludedStatuses?: readonly TLibraryStatus[]
  onStatusChange?: (status: IUserItemNormalized['status'] | null) => void
}

export type { IAddInListModalProps }
