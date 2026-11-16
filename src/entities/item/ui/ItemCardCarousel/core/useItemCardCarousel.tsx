import { ItemCard } from '@entities/item/ui/ItemCard'
import { isNil } from '@shared/functions/checks/isNil'
import type { TCarouselGap } from '@shared/ui/Carousel'
import { Icon } from '@shared/ui/Icon'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import type { ComponentProps } from 'react'
import st from './ItemCardCarousel.module.scss'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const useItemCardCarousel = (props: IItemCardCarouselProps) => {
  const { className, isLoading, items, label, link, variant = 'big' } = props

  const isBig = variant === 'big'
  const gap: TCarouselGap = isBig ? 24 : 12
  const headingSize: ComponentProps<typeof Text>['fontSize'] = isBig ? 32 : 20
  const linkSize: ComponentProps<typeof Text>['fontSize'] = isBig ? 20 : 12
  const isHeaderVisible = !isNil(label) || !isNil(link)

  const isShowingSkeletons = isLoading === true && items.length === 0
  const slides = isShowingSkeletons
    ? Array.from({ length: 8 }, (_, index) => {
        return <Skeleton className={st.skeleton} key={index} />
      })
    : items.map((entry) => {
        const { item } = entry

        return <ItemCard {...entry} key={item.itemId} variant={variant} />
      })

  if (!isShowingSkeletons && link?.isSlideVisible === true) {
    slides.push(
      <Link className={st.linkSlide} href={link.href} key="catalogue-link">
        <Icon name="chevronRight" size={32} />
        <Text fontSize={linkSize} render={<span />}>
          {link.label}
        </Text>
      </Link>,
    )
  }

  const isDraggable = !isShowingSkeletons
  const isEmpty = slides.length === 0

  return {
    className,
    gap,
    headingSize,
    isDraggable,
    isEmpty,
    isHeaderVisible,
    label,
    link,
    linkSize,
    slides,
    variant,
  }
}

export { useItemCardCarousel }
