import type { IItemNormalized } from '@entities/item/types/IItemNormalized'
import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IOpenAddInListModalProps {
  data: Pick<IItemNormalized, 'itemId'>

  excludedStatuses?: readonly TLibraryStatus[]
  onStatusChange?: (status: IUserItemNormalized['status'] | null) => void
}

interface IAddInListModalProps extends IOpenAddInListModalProps {
  onAuthorize: () => void
}

export type { IAddInListModalProps, IOpenAddInListModalProps }
