import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'
import { ItemCardCarousel } from '../core/ItemCardCarousel'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const onEditLibraryEntry = fn<(itemId: string) => void>()

const data = [
  {
    data: {
      itemId: 'night-train',
      title: { ru: 'Ночной поезд', en: null },
      posterUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',
      ratingAverage: 8.2,
      viewer: { status: 'inProgress' },
      series: { releasedEpisodeCount: 4, episodeCount: 12 },
    },
    onEditLibraryEntry,
  },
  {
    data: {
      itemId: 'island-radio',
      title: { ru: 'Радио с острова', en: null },
      posterUrl: null,
      viewer: { status: 'planned' },
    },
    onEditLibraryEntry,
  },
  {
    data: {
      itemId: 'paper-city',
      title: { ru: 'Бумажный город', en: null },
      posterUrl: null,
      ratingAverage: 7.6,
    },
    onEditLibraryEntry,
  },
] satisfies IItemCardCarouselProps['data']

const meta = {
  title: 'Entities/Item/ItemCardCarousel',
  component: ItemCardCarousel,
  tags: ['autodocs'],
  args: {
    data,
    isLoading: false,
    label: 'Подборка',
    variant: 'big',
  },
  argTypes: {
    data: {
      control: false,
      table: {
        type: { summary: 'IItemCardCarouselProps["data"]' },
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

const Variants: TStory = {
  name: 'Большие и компактные карточки',
  args: {
    link: { href: '/', label: 'На главную', isSlideVisible: true },
  },
  render: (args) => {
    return (
      <div
        style={{
          display: 'grid',
          gap: 24,
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          maxWidth: 960,
        }}
      >
        <ItemCardCarousel {...args} variant="big" />
        <ItemCardCarousel {...args} variant="small" />
      </div>
    )
  },
}

const Loading: TStory = {
  name: 'Первая загрузка',
  args: {
    data: [],
    isLoading: true,
  },
}

export { DocsPreview, Loading, Variants }
export default meta
