import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'

import { Box } from '@shared/ui/Box'
import { ItemCardCarousel } from '../core/ItemCardCarousel'
import type { IItemCardCarouselProps } from '../types/IItemCardCarouselProps'

const onEditLibraryEntry = fn<(itemId: string) => void>()

const DEMO_ITEMS = [
  {
    data: {
      itemId: 'night-train',
      title: 'Ночной поезд',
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
      title: 'Радио с острова',
      posterUrl: null,
      viewer: { status: 'planned' },
    },
    onEditLibraryEntry,
  },
  {
    data: {
      itemId: 'paper-city',
      title: 'Бумажный город',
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
    data: DEMO_ITEMS,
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
  render: () => <ItemCardCarousel data={DEMO_ITEMS} />,
}

const Sizes: TStory = {
  render: (args) => (
    <Box flexDirection="column" gap={24}>
      <ItemCardCarousel {...args} variant="big" />
      <ItemCardCarousel {...args} variant="small" />
    </Box>
  ),
}

const WithCatalogueLink: TStory = {
  args: {
    link: { href: '/', label: 'На главную', isSlideVisible: true },
  },
}

const Loading: TStory = {
  args: {
    data: [],
    isLoading: true,
  },
}

export { DocsPreview, Sizes, WithCatalogueLink, Loading }
export default meta
