'use client'

import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Carousel } from '@shared/ui/Carousel'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import st from './ItemCardCarousel.module.scss'
import { useItemCardCarousel } from './useItemCardCarousel'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const ItemCardCarousel = (props: IItemCardCarouselProps) => {
  const {
    className,
    gap,
    isDraggable,
    isEmpty,
    isHeaderVisible,
    label,
    link,
    slides,
    variant,
  } = useItemCardCarousel(props)

  if (isEmpty) {
    return null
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
      <Carousel gap={gap} isDraggable={isDraggable} items={slides} />
    </section>
  )
}

export { ItemCardCarousel }
