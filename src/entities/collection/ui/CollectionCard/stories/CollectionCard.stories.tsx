import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { CollectionCard } from '../core/CollectionCard'

const meta = {
  title: 'Entities/Collection/CollectionCard',
  component: CollectionCard,
  tags: ['autodocs'],
  args: {
    collection: {
      title: { ru: 'Истории у моря', en: 'Stories by the Sea' },
      posterUrl: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21',
      author: { displayName: 'Мира', avatarUrl: null },
      summary: { itemCount: 24, ratingAverage: 8.4 },
    },
    variant: 'big',
  },
  argTypes: {
    collection: {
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

const WithViewerRating: TStory = {
  name: 'Со ссылкой и личной оценкой',
  args: {
    href: '/',
    collection: {
      ...meta.args.collection,
      viewer: { rating: 9 },
    },
  },
}

const CompactWithoutPoster: TStory = {
  name: 'Компактная без обложки',
  args: {
    variant: 'small',
    collection: {
      title: { ru: 'Будущие находки', en: null },
      posterUrl: null,
      author: null,
      summary: { itemCount: 0, ratingAverage: null },
    },
  },
}

export { CompactWithoutPoster, DocsPreview, WithViewerRating }
export default meta
