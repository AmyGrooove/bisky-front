import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { FactCard } from '../core/FactCard'

const meta = {
  title: 'Entities/Fact/FactCard',
  component: FactCard,
  tags: ['autodocs'],
  args: {
    data: {
      text: 'Свет от Солнца доходит до Земли примерно за восемь минут.',
      author: {
        userId: '507f1f77bcf86cd799439011',
        displayName: 'Анна Орлова',
        avatarUrl: null,
      },
    },
    variant: 'big',
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      table: {
        type: { summary: 'IFactCardProps["data"]' },
      },
    },
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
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
} satisfies Meta<typeof FactCard>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const WithAuthor: TStory = {
  name: 'Большая карточка с автором',
}

const Compact: TStory = {
  name: 'Компактная карточка на английском без автора',
  args: {
    data: {
      text: 'The Moon reflects sunlight.',
      author: null,
    },
    variant: 'small',
  },
}

export { DocsPreview, WithAuthor, Compact }
export default meta
