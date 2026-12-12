import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { FactCard } from '../core/FactCard'
import { DEMO_FACT } from './DEMO_FACT'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Entities/Fact/FactCard',
  component: FactCard,
  tags: ['autodocs'],
  args: {
    data: DEMO_FACT,
    variant: 'big',
  },
  argTypes: {
    data: { control: 'object' },
    className: { control: 'text' },
    variant: {
      control: 'radio',
      options: VARIANTS,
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
      {VARIANTS.map((variant) => (
        <FactCard {...args} key={variant} variant={variant} />
      ))}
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
