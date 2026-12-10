import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn } from 'storybook/test'

import { Box } from '@shared/ui/Box'
import { ItemCard } from '../core/ItemCard'
import type { IItemCardProps } from '../types/IItemCardProps'

const DEMO_ITEM = {
  itemId: '507f1f77bcf86cd799439011',
  title: 'Ночной поезд',
  posterUrl: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8',
  ratingAverage: 8.2,
} satisfies IItemCardProps['data']

const onEditLibraryEntry = fn<(itemId: string) => void>()

const meta = {
  title: 'Entities/Item/ItemCard',
  component: ItemCard,
  tags: ['autodocs'],
  args: {
    data: DEMO_ITEM,
    variant: 'big',
    onEditLibraryEntry,
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      table: { type: { summary: 'IItemCardProps["data"]' } },
    },
    className: {
      control: { type: 'text' },
      table: { type: { summary: 'string' } },
    },
    href: {
      control: { type: 'text' },
      table: { type: { summary: 'Route' } },
    },
    variant: {
      control: { type: 'radio' },
      options: ['big', 'small'],
      table: {
        type: { summary: '"big" | "small"' },
        defaultValue: { summary: 'big' },
      },
    },
    onEditLibraryEntry: {
      control: false,
      table: { type: { summary: '(itemId: string) => void' } },
    },
  },
} satisfies Meta<typeof ItemCard>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <ItemCard data={DEMO_ITEM} onEditLibraryEntry={onEditLibraryEntry} />
  ),
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="start" flexWrap="wrap" gap={12}>
      <ItemCard {...args} variant="big" />
      <ItemCard {...args} variant="small" />
    </Box>
  ),
}

const WithoutPoster: TStory = {
  args: { data: { ...DEMO_ITEM, posterUrl: null } },
}

const InLibrary: TStory = {
  args: {
    data: {
      ...DEMO_ITEM,
      viewer: { status: 'inProgress' },
    },
  },
}

const EpisodeProgress: TStory = {
  args: {
    data: {
      ...DEMO_ITEM,
      series: { releasedEpisodeCount: 4, episodeCount: 12 },
    },
  },
}

const EditLibraryEntry: TStory = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'))
    await expect(args.onEditLibraryEntry).toHaveBeenCalledWith(args.data.itemId)
  },
}

export {
  DocsPreview,
  Sizes,
  WithoutPoster,
  InLibrary,
  EpisodeProgress,
  EditLibraryEntry,
}
export default meta
