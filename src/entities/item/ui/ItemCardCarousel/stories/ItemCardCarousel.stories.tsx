import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'
import { ItemCardCarousel } from '../core/ItemCardCarousel'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const onEditLibraryEntry = fn<(itemId: string) => void>()

const items = [
  {
    item: {
      itemId: 'night-train',
      title: { ru: 'Ночной поезд', en: null },
      posterUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',
      ratingAverage: 8.2,
      viewer: { status: 'inProgress' },
    },
    series: { releasedEpisodeCount: 4, episodeCount: 12 },
    onEditLibraryEntry,
  },
  {
    item: {
      itemId: 'island-radio',
      title: { ru: 'Радио с острова', en: null },
      posterUrl: null,
      viewer: { status: 'planned' },
    },
    onEditLibraryEntry,
  },
  {
    item: {
      itemId: 'paper-city',
      title: { ru: 'Бумажный город', en: null },
      posterUrl: null,
      ratingAverage: 7.6,
    },
    onEditLibraryEntry,
  },
] satisfies IItemCardCarouselProps['items']

const meta = {
  title: 'Entities/Item/ItemCardCarousel',
  component: ItemCardCarousel,
  tags: ['autodocs'],
  decorators: [
    (Story) => {
      return (
        <div style={{ maxWidth: 480 }}>
          <Story />
        </div>
      )
    },
  ],
  args: {
    items,
    isLoading: false,
    label: 'Подборка',
    variant: 'big',
  },
  argTypes: {
    items: {
      control: false,
      table: {
        type: { summary: 'IItemCardCarouselProps["items"]' },
      },
    },
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    isLoading: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    label: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    link: {
      control: { type: 'object' },
      table: {
        type: { summary: 'IItemCardCarouselProps["link"]' },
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
} satisfies Meta<typeof ItemCardCarousel>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Compact: TStory = {
  name: 'Компактная подборка со ссылкой',
  args: {
    link: { href: '/', label: 'Вся подборка', isSlideVisible: true },
    variant: 'small',
  },
}

const Loading: TStory = {
  name: 'Первая загрузка',
  args: {
    items: [],
    isLoading: true,
  },
}

export { Compact, DocsPreview, Loading }
export default meta
