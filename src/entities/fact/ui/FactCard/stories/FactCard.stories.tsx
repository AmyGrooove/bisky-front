import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { FactCard } from '../core/FactCard'

const DEMO_FACT = {
  text: 'Свет от Солнца доходит до Земли примерно за восемь минут.',
  author: {
    userId: '507f1f77bcf86cd799439011',
    displayName: 'lunar_fox',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
  },
}

const meta = {
  title: 'Entities/Fact/FactCard',
  component: FactCard,
  tags: ['autodocs'],
  args: {
    data: DEMO_FACT,
    variant: 'big',
  },
  argTypes: {
    data: {
      control: 'object',
    },
    className: {
      control: 'text',
    },
    variant: {
      control: 'radio',
      options: ['small', 'big'],
      table: { defaultValue: { summary: 'big' } },
    },
  },
} satisfies Meta<typeof FactCard>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <FactCard data={DEMO_FACT} />,
}

const Variants: TStory = {
  render: (args) => (
    <Box flexDirection="column" gap={12}>
      <FactCard {...args} variant="big" />
      <FactCard {...args} variant="small" />
    </Box>
  ),
}

const WithoutAvatar: TStory = {
  args: {
    data: {
      ...DEMO_FACT,
      author: {
        ...DEMO_FACT.author,
        avatarUrl: null,
      },
    },
  },
}

const WithoutAuthor: TStory = {
  args: {
    data: {
      ...DEMO_FACT,
      author: null,
    },
  },
}

export { DocsPreview, Variants, WithoutAvatar, WithoutAuthor }
export default meta
