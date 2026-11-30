import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { FactCard } from '../core/FactCard'

const meta = {
  title: 'Entities/Fact/FactCard',
  component: FactCard,
  tags: ['autodocs'],
  parameters: { nextjs: { appDirectory: true } },
  args: {
    data: {
      text: 'Свет от Солнца доходит до Земли примерно за восемь минут.',
      author: {
        userId: '507f1f77bcf86cd799439011',
        displayName: 'lunar_fox',
        avatarUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
      },
    },
    variant: 'big',
  },
  argTypes: {
    data: {
      description: 'Текст факта и данные автора. При null карточка скрыта.',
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
      description: 'Большая карточка показывает иллюстрацию факта.',
      control: { type: 'radio' },
      options: ['small', 'big'],
      table: {
        type: { summary: '"small" | "big"' },
        defaultValue: { summary: 'big' },
      },
    },
  },
} satisfies Meta<typeof FactCard>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Variants: TStory = {
  name: 'Сравнение размеров',
  render: (args) => {
    return (
      <Box flexDirection="column" gap={12}>
        <FactCard {...args} variant="big" />
        <FactCard {...args} variant="small" />
      </Box>
    )
  },
}

const WithoutAvatar: TStory = {
  name: 'Автор без аватарки',
  args: {
    data: {
      ...meta.args.data,
      author: {
        ...meta.args.data.author,
        avatarUrl: null,
      },
    },
  },
}

const WithoutAuthor: TStory = {
  name: 'Английский текст без автора',
  args: {
    data: {
      text: 'The Moon reflects sunlight.',
      author: null,
    },
  },
}

export { DocsPreview, Variants, WithoutAvatar, WithoutAuthor }
export default meta
