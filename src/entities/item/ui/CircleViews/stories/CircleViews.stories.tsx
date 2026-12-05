import { CircleViews } from '@entities/item/ui/CircleViews'
import { Box } from '@shared/ui/Box'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

const DEMO_STATS = {
  statusCounts: {
    planned: 24,
    inProgress: 17,
    onHold: 6,
    completed: 48,
    dropped: 5,
  },
}

const meta = {
  title: 'Entities/Item/CircleViews',
  component: CircleViews,
  tags: ['autodocs'],
  args: {
    isLoading: false,
    variant: 'big',
    data: DEMO_STATS,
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
    data: {
      control: { type: 'object' },
      table: {
        type: { summary: '{ statusCounts: IItemStatusCounts }' },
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
  render: () => <CircleViews data={DEMO_STATS} />,
}

const Sizes: TStory = {
  render: (args) => {
    return (
      <Box alignItems="center" gap={16}>
        <CircleViews {...args} variant="big" />
        <CircleViews {...args} variant="small" />
      </Box>
    )
  },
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
