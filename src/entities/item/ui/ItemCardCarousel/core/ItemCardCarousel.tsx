'use client'

import Link from 'next/link'

import { ItemCard } from '@entities/item/ui/ItemCard'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Carousel } from '@shared/ui/Carousel'
import { Icon } from '@shared/ui/Icon'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'
import st from './ItemCardCarousel.module.scss'
import { useItemCardCarousel } from './useItemCardCarousel'

const ItemCardCarousel = (props: IItemCardCarouselProps) => {
  const {
    className,
    data,
    isEmpty,
    isHeaderVisible,
    isShowingSkeletons,
    label,
    link,
    slideLink,
    variant,
  } = useItemCardCarousel(props)

  if (isEmpty) {
    return null
  }

  const slides = isShowingSkeletons
    ? Array.from({ length: 8 }, (_, index) => (
        <Skeleton className={st.skeleton} key={index} />
      ))
    : data.map((entry) => (
        <ItemCard {...entry} key={entry.data.itemId} variant={variant} />
      ))

  if (!isNil(slideLink)) {
    slides.push(
      <Link className={st.linkSlide} href={slideLink.href} key="catalogue-link">
        <Icon name="chevronRight" size={32} />
        <Text className={st.linkLabel} render={<span />}>
          {slideLink.label}
        </Text>
      </Link>,
    )
  }

  return (
    <section className={cn(st.root, st[`root_${variant}`], className)}>
      {isHeaderVisible && (
        <header className={st.header}>
          {!isNil(label) && (
            <Text className={st.heading} render={<h2 />}>
              {label}
            </Text>
          )}
          {!isNil(link) && (
            <Link className={st.link} href={link.href}>
              <Text className={st.linkLabel} render={<span />}>
                {link.label}
              </Text>
              <Icon name="chevronRight" size={16} />
            </Link>
          )}
        </header>
      )}
      <Carousel
        gap={variant === 'big' ? 24 : 12}
        isDraggable={!isShowingSkeletons}
        items={slides}
      />
    </section>
  )
}

export { ItemCardCarousel }
