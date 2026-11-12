import type { IRecommendationsResponse } from '@entities/item/api/useQueryRecommendations'
import type { IUserItem } from '@entities/userItem/types/IUserItem'
import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

interface IOpenAddInListModalProps extends Pick<
  IRecommendationsResponse['items'][number],
  'itemId'
> {
  excludedStatuses?: readonly TLibraryStatus[]
  onStatusChange?: (status: IUserItem['status'] | null) => void
}

interface IAddInListModalProps extends IOpenAddInListModalProps {
  onAuthorize: () => void
}

export type { IAddInListModalProps, IOpenAddInListModalProps }
