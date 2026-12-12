import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { CircleViews } from '../core/CircleViews'
import { DEMO_STATS } from './DEMO_STATS'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Entities/Item/CircleViews',
  component: CircleViews,
  tags: ['autodocs'],
  args: {
    data: DEMO_STATS,
    isLoading: false,
    variant: 'big',
  },
  argTypes: {
    data: { control: 'object' },
    className: { control: 'text' },
    isLoading: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    variant: {
      control: 'radio',
      options: VARIANTS,
      table: { defaultValue: { summary: 'big' } },
    },
  },
} satisfies Meta<typeof CircleViews>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <CircleViews data={DEMO_STATS} />,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={16}>
      {VARIANTS.map((variant) => (
        <CircleViews {...args} key={variant} variant={variant} />
      ))}
    </Box>
  ),
}

const Empty: TStory = {
  args: {
    data: {
      statusCounts: {
        planned: 0,
        inProgress: 0,
        onHold: 0,
        completed: 0,
        dropped: 0,
      },
    },
  },
}

const Loading: TStory = {
  args: { isLoading: true },
}

export { DocsPreview, Sizes, Empty, Loading }
export default meta
