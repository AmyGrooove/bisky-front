import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import { useContext } from 'react'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const useCollectionCard = (props: ICollectionCardProps) => {
  const { data, className, href, variant = 'big' } = props
  const { author, posterUrl, summary, title: collectionTitle, viewer } = data
  const { itemCount, ratingAverage } = summary

  const locale = useContext(TEXT_LOCALE_CONTEXT)

  const authorData =
    !isNil(author) && !isNil(author.userId) && !isEmptyString(author.userId)
      ? { ...author, userId: author.userId }
      : null
  const authorName = author?.displayName

  const title = isEmptyString(collectionTitle)
    ? undefined
    : collectionTitle.trim()

  const badgeSize: TBadgeSize = variant === 'big' ? 'medium' : 'small'

  const averageRating = ratingAverage?.toLocaleString(locale, {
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
