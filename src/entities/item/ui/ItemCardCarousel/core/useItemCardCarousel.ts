import { isEmptyArray } from '@shared/functions/checks/isEmptyArray'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'

import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const useItemCardCarousel = (props: IItemCardCarouselProps) => {
  const {
    className,
    data,
    isLoading = false,
    label: sectionLabel,
    link: catalogueLink,
    variant = 'big',
  } = props

  const label = isEmptyString(sectionLabel) ? undefined : sectionLabel
  const link = isEmptyString(catalogueLink?.label) ? undefined : catalogueLink
  const isHeaderVisible = !isNil(label) || !isNil(link)

  const isDataEmpty = isEmptyArray(data)
  const isShowingSkeletons = isLoading && isDataEmpty
  const slideLink =
    !isShowingSkeletons && link?.isSlideVisible === true ? link : undefined
  const isEmpty = isDataEmpty && !isShowingSkeletons && isNil(slideLink)

  return {
    className,
    data,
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
