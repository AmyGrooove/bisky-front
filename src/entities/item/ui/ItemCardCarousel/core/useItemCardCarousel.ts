import { isEmptyArray } from '@shared/functions/checks/isEmptyArray'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { TCarouselGap } from '@shared/ui/Carousel'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const useItemCardCarousel = (props: IItemCardCarouselProps) => {
  const {
    className,
    data,
    isLoading,
    label: sectionLabel,
    link: catalogueLink,
    variant = 'big',
  } = props

  const label = isEmptyString(sectionLabel) ? undefined : sectionLabel
  const link = isEmptyString(catalogueLink?.label) ? undefined : catalogueLink
  const gap: TCarouselGap = variant === 'big' ? 24 : 12
  const isHeaderVisible = !isNil(label) || !isNil(link)

  const isDataEmpty = isEmptyArray(data)
  const isShowingSkeletons = isLoading === true && isDataEmpty
  const slideLink =
    !isShowingSkeletons && link?.isSlideVisible === true ? link : undefined
  const isDraggable = !isShowingSkeletons
  const isEmpty = isDataEmpty && !isShowingSkeletons && isNil(slideLink)

  return {
    className,
    data,
    gap,
    isDraggable,
    isEmpty,
    isHeaderVisible,
    isShowingSkeletons,
    label,
    link,
    slideLink,
    variant,
  }
}

export { useItemCardCarousel }
