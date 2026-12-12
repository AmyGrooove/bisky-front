import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Skeleton } from '../core/Skeleton'

const meta = {
  title: 'Shared/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { isFlexShrinkDisabled: false },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    isFlexShrinkDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    render: {
      control: false,
      table: { type: { summary: 'useRender.ComponentProps<"div">["render"]' } },
    },
  },
} satisfies Meta<typeof Skeleton>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Skeleton render={<div style={{ height: 24, width: 240 }} />} />
  ),
}

const Layout: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12} style={{ maxWidth: 360 }}>
      <Skeleton
        {...args}
        render={<div style={{ borderRadius: '50%', height: 48, width: 48 }} />}
      />
      <Box flexDirection="column" gap={8} style={{ width: '100%' }}>
        <Skeleton
          {...args}
          render={<div style={{ height: 16, width: '60%' }} />}
        />
        <Skeleton {...args} render={<div style={{ height: 16 }} />} />
      </Box>
    </Box>
  ),
}

const FlexShrinkDisabled: TStory = {
  args: { isFlexShrinkDisabled: true },
  render: (args) => (
    <Box gap={12} style={{ maxWidth: 240 }}>
      <Skeleton {...args} render={<div style={{ height: 32, width: 160 }} />} />
      <Skeleton {...args} render={<div style={{ height: 32, width: 160 }} />} />
    </Box>
  ),
}

const FlexShrinkAllowed: TStory = {
  ...FlexShrinkDisabled,
  args: { isFlexShrinkDisabled: false },
}

export { DocsPreview, Layout, FlexShrinkDisabled, FlexShrinkAllowed }
export default meta
