import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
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

const Variants: TStory = {
  name: 'Сравнение размеров',
  render: (args) => {
    return (
      <Box
        gap={12}
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(min(100%, 20rem), 1fr))',
        }}
      >
        <FactCard {...args} variant="big" />
        <FactCard {...args} variant="small" />
      </Box>
    )
  },
}

const WithoutAuthor: TStory = {
  name: 'Английский текст без автора',
  args: {
    data: {
      text: { ru: null, en: 'The Moon reflects sunlight.' },
      author: null,
    },
  },
}

export { DocsPreview, Variants, WithoutAuthor }
export default meta
