import { ItemCard } from '@entities/item/ui/ItemCard'
import { isEmptyArray } from '@shared/functions/checks/isEmptyArray'
import { isNil } from '@shared/functions/checks/isNil'
import type { TCarouselGap } from '@shared/ui/Carousel'
import { Icon } from '@shared/ui/Icon'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import st from './ItemCardCarousel.module.scss'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const useItemCardCarousel = (props: IItemCardCarouselProps) => {
  const { className, data, isLoading, label, link, variant = 'big' } = props

  const isBig = variant === 'big'
  const gap: TCarouselGap = isBig ? 24 : 12
  const isHeaderVisible = !isNil(label) || !isNil(link)

  const isShowingSkeletons = isLoading === true && isEmptyArray(data)
  const slides = isShowingSkeletons
    ? Array.from({ length: 8 }, (_, index) => {
        return <Skeleton className={st.skeleton} key={index} />
      })
    : data.map((entry) => {
        return <ItemCard {...entry} key={entry.data.itemId} variant={variant} />
      })

  if (!isShowingSkeletons && link?.isSlideVisible === true) {
    slides.push(
      <Link className={st.linkSlide} href={link.href} key="catalogue-link">
        <Icon name="chevronRight" size={32} />
        <Text className={st.linkLabel} render={<span />}>
          {link.label}
        </Text>
      </Link>,
    )
  }

  const isDraggable = !isShowingSkeletons
  const isEmpty = isEmptyArray(slides)

  return {
    className,
    gap,
    isDraggable,
    isEmpty,
    isHeaderVisible,
    label,
    link,
    slides,
    variant,
  }
}

export { useItemCardCarousel }
