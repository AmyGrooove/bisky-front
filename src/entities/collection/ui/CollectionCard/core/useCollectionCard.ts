import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { TBadgeSize } from '@shared/ui/Badge'
import type { ICollectionCardProps } from '../types/ICollectionCardProps'

const ITEM_COUNT_PLURAL_RULES = new Intl.PluralRules('ru-RU')

const useCollectionCard = (props: ICollectionCardProps) => {
  const { data, className, href, variant = 'big' } = props
  const { author, posterUrl, summary, title: collectionTitle, viewer } = data
  const { itemCount, ratingAverage } = summary

  const authorData =
    !isNil(author) && !isNil(author.userId) && author.userId !== ''
      ? { ...author, userId: author.userId }
      : null
  const authorName = author?.displayName

  const labels = ENTITIES_DICTIONARY.collection.card
  const titleOptions =
    typeof collectionTitle === 'string'
      ? [collectionTitle.trim()]
      : [collectionTitle.ru?.trim(), collectionTitle.en?.trim()]
  const title =
    titleOptions.find((value) => !isNil(value) && !isEmptyString(value)) ??
    labels.untitled

  const countForm = ITEM_COUNT_PLURAL_RULES.select(itemCount)
  const countLabel =
    countForm === 'one' || countForm === 'few' ? countForm : 'many'
  const itemCountText = `${itemCount} ${labels.itemCount[countLabel]}`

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
    itemCountText,
    labels,
    posterUrl,
    title,
    variant,
    viewerRating,
  }
}

export { useCollectionCard }
