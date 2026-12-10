import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { CollectionCard } from '../core/CollectionCard'

const DEMO_COLLECTION = {
  title: 'Истории у моря',
  posterUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
  author: { displayName: 'Мира', avatarUrl: null },
  summary: { itemCount: 24, ratingAverage: 8.4 },
}

const meta = {
  title: 'Entities/Collection/CollectionCard',
  component: CollectionCard,
  tags: ['autodocs'],
  args: {
    data: DEMO_COLLECTION,
    variant: 'big',
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      table: {
        type: { summary: 'ICollectionCardProps["data"]' },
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
  render: () => <CollectionCard data={DEMO_COLLECTION} />,
}

const Sizes: TStory = {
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
  args: {
    data: {
      ...DEMO_COLLECTION,
      viewer: { rating: 9 },
    },
  },
}

const WithoutPoster: TStory = {
  args: { data: { ...DEMO_COLLECTION, posterUrl: null } },
}

const WithAuthorLink: TStory = {
  args: {
    data: {
      ...DEMO_COLLECTION,
      author: { ...DEMO_COLLECTION.author, userId: '507f1f77bcf86cd799439011' },
    },
  },
}

export { DocsPreview, Sizes, WithViewerRating, WithoutPoster, WithAuthorLink }
export default meta
