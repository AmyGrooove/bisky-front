import type { ItemCard } from '@entities/item/ui/ItemCard'
import type { Route } from 'next'
import type { ComponentProps } from 'react'

type TItemCardProps = ComponentProps<typeof ItemCard>

interface IItemCardCarouselProps {
  items: readonly Pick<
    TItemCardProps,
    | 'item'
    | 'href'
    | 'series'
    | 'relation'
    | 'repeatCount'
    | 'onEditLibraryEntry'
  >[]

  className?: string
  isLoading?: boolean
  label?: string
  link?: {
    href: Route
    label: string
    isSlideVisible?: boolean
  }
  variant?: TItemCardProps['variant']
}

export type { IItemCardCarouselProps }
