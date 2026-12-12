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

  const isShowingSkeletons = isLoading && data.length === 0
  const isSlideVisible = !isShowingSkeletons && link?.isSlideVisible === true
  const isEmpty = !isLoading && data.length === 0 && !isSlideVisible

  return {
    className,
    data,
    isEmpty,
    isHeaderVisible,
    isShowingSkeletons,
    label,
    link,
    isSlideVisible,
    variant,
  }
}

export { useItemCardCarousel }
