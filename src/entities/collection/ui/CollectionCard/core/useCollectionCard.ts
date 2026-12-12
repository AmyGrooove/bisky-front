import { useContext } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'
import type { TBadgeSize } from '@shared/ui/Badge'

import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const useCollectionCard = (props: ICollectionCardProps) => {
  const { data, className, href, variant = 'big' } = props
  const { author, summary, viewer } = data

  const text = useEntitiesText()
  const locale = useContext(TEXT_LOCALE_CONTEXT)

  const badgeSize: TBadgeSize = variant === 'big' ? 'medium' : 'small'
  const authorData =
    !isNil(author?.userId) && !isEmptyString(author.userId)
      ? { ...author, userId: author.userId }
      : null
  const title = isEmptyString(data.title)
    ? text.collection.card.untitled
    : data.title.trim()
  const averageRating = summary.ratingAverage?.toLocaleString(locale, {
    maximumFractionDigits: 1,
  })
  const viewerRating = viewer?.rating

  return {
    authorData,
    badgeSize,
    data,
    averageRating,
    className,
    href,
    text,
    title,
    variant,
    viewerRating,
  }
}

export { useCollectionCard }
