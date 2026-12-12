import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Carousel } from '../core/Carousel'
import { GAPS } from './GAPS'
import { ITEMS } from './ITEMS'

const meta = {
  title: 'Shared/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 800 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    gap: 12,
    isCentered: false,
    isDraggable: true,
    isLoop: false,
    isNavigationVisible: true,
    items: ITEMS,
  },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    items: { control: false, table: { type: { summary: 'ReactElement[]' } } },
    isNavigationVisible: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    isDraggable: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'true' },
        type: { summary: 'boolean' },
      },
    },
    autoScrollInterval: {
      control: 'number',
      table: { type: { summary: 'number' } },
    },
    gap: {
      control: 'radio',
      options: GAPS,
      table: {
        defaultValue: { summary: '12' },
        type: { summary: 'TCarouselGap' },
      },
    },
    isCentered: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    isLoop: {
      control: 'boolean',
      table: {
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
  },
} satisfies Meta<typeof Carousel>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Carousel items={ITEMS} />,
}

const DisabledDragging: TStory = {
  args: { isDraggable: false },
}

const AutomaticMovement: TStory = {
  args: {
    autoScrollInterval: 2000,
    isLoop: true,
  },
}

const Centered: TStory = {
  args: { isCentered: true },
}

const CenteredLooping: TStory = {
  args: {
    isCentered: true,
    isLoop: true,
  },
}

const Gaps: TStory = {
  render: (args) => (
    <Box flexDirection="column" gap={24}>
      {GAPS.map((gap) => (
        <Carousel {...args} gap={gap} key={gap} />
      ))}
    </Box>
  ),
}

export {
  DocsPreview,
  DisabledDragging,
  AutomaticMovement,
  Centered,
  CenteredLooping,
  Gaps,
}
export default meta
