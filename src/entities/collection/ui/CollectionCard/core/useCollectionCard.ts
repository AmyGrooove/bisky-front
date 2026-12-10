import { useContext } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText'

import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const useCollectionCard = (props: ICollectionCardProps) => {
  const { data, className, href, variant = 'big' } = props
  const { author, posterUrl, summary, title: collectionTitle, viewer } = data
  const { itemCount, ratingAverage } = summary

  const text = useEntitiesText()
  const locale = useContext(TEXT_LOCALE_CONTEXT)

  const authorData =
    !isNil(author) && !isNil(author.userId) && !isEmptyString(author.userId)
      ? { ...author, userId: author.userId }
      : null
  const authorName = author?.displayName

  const title = isEmptyString(collectionTitle)
    ? text.collection.card.untitled
    : collectionTitle.trim()
  const averageRating = ratingAverage?.toLocaleString(locale, {
    maximumFractionDigits: 1,
  })
  const viewerRating = viewer?.rating

  return {
    authorData,
    authorName,
    averageRating,
    className,
    href,
    itemCount,
    posterUrl,
    text,
    title,
    variant,
    viewerRating,
  }
}

export { useCollectionCard }
