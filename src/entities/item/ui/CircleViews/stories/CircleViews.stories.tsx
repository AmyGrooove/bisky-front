import { CircleViews } from '@entities/item/ui/CircleViews'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

const meta = {
  title: 'Entities/Item/CircleViews',
  component: CircleViews,
  tags: ['autodocs'],
  args: {
    isLoading: false,
    variant: 'big',
    statusCounts: {
      planned: 24,
      inProgress: 17,
      onHold: 6,
      completed: 48,
      dropped: 5,
    },
  },
  argTypes: {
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
    statusCounts: {
      control: { type: 'object' },
      table: {
        type: { summary: 'IItemStatusCounts' },
      },
    },
    variant: {
      control: { type: 'inline-radio' },
      options: ['big', 'small'],
      table: {
        type: { summary: '"big" | "small"' },
        defaultValue: { summary: 'big' },
      },
    },
  },
} satisfies Meta<typeof CircleViews>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Compact: TStory = {
  name: 'Компактное кольцо',
  args: { variant: 'small' },
}

const Empty: TStory = {
  name: 'Пустое распределение',
  args: {
    statusCounts: {
      planned: 0,
      inProgress: 0,
      onHold: 0,
      completed: 0,
      dropped: 0,
    },
  },
}

const Loading: TStory = {
  name: 'Загрузка',
  args: { isLoading: true },
}

export { DocsPreview, Compact, Empty, Loading }
export default meta
