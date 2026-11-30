import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const useCollectionCard = (props: ICollectionCardProps) => {
  const { data, className, href, variant = 'big' } = props
  const { author, posterUrl, summary, title: collectionTitle, viewer } = data
  const { itemCount, ratingAverage } = summary

  const authorData =
    !isNil(author) && !isNil(author.userId) && author.userId !== ''
      ? { ...author, userId: author.userId }
      : null
  const authorName = author?.displayName

  const titleOptions =
    typeof collectionTitle === 'string'
      ? [collectionTitle.trim()]
      : [collectionTitle.ru?.trim(), collectionTitle.en?.trim()]
  const title = titleOptions.find(
    (value) => !isNil(value) && !isEmptyString(value),
  )

  const badgeSize: TBadgeSize = variant === 'big' ? 'medium' : 'small'

  const averageRating = ratingAverage?.toLocaleString('ru-RU', {
    maximumFractionDigits: 1,
  })
  const viewerRating = viewer?.rating

  return {
    authorData,
    authorName,
    averageRating,
    badgeSize,
    className,
    href,
    itemCount,
    posterUrl,
    title,
    variant,
    viewerRating,
  }
}

export { useCollectionCard }
