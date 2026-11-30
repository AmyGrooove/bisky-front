import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { CollectionCard } from '../core/CollectionCard'

const meta = {
  title: 'Entities/Collection/CollectionCard',
  component: CollectionCard,
  tags: ['autodocs'],
  args: {
    data: {
      title: { ru: 'Истории у моря', en: 'Stories by the Sea' },
      posterUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
      author: { displayName: 'Мира', avatarUrl: null },
      summary: { itemCount: 24, ratingAverage: 8.4 },
    },
    variant: 'big',
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      table: {
        type: { summary: 'ICollectionCardData' },
      },
    },
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    href: {
      control: { type: 'text' },
      table: {
        type: { summary: 'Route' },
      },
    },
    variant: {
      control: { type: 'radio' },
      options: ['big', 'small'],
      table: {
        type: { summary: '"big" | "small"' },
        defaultValue: { summary: 'big' },
      },
    },
  },
} satisfies Meta<typeof CollectionCard>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Sizes: TStory = {
  name: 'Размеры',
  render: (args) => {
    return (
      <Box alignItems="start" flexWrap="wrap" gap={12}>
        <CollectionCard {...args} variant="big" />
        <CollectionCard {...args} variant="small" />
      </Box>
    )
  },
}

const WithViewerRating: TStory = {
  name: 'С личной оценкой',
  args: {
    data: {
      ...meta.args.data,
      viewer: { rating: 9 },
    },
  },
}

const WithoutPoster: TStory = {
  name: 'Без обложки',
  args: {
    data: {
      title: { ru: 'Будущие находки', en: null },
      posterUrl: null,
      author: null,
      summary: { itemCount: 0, ratingAverage: null },
    },
  },
}

export { DocsPreview, Sizes, WithoutPoster, WithViewerRating }
export default meta
