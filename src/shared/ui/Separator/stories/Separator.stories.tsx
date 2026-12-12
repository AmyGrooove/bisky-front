import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Separator } from '../core/Separator'

const meta = {
  title: 'Shared/Separator',
  component: Separator,
  tags: ['autodocs'],
  args: { orientation: 'horizontal' },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      table: {
        type: { summary: 'TSeparatorOrientation' },
        defaultValue: { summary: 'horizontal' },
      },
    },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
  },
  render: (args) => (
    <Box
      flexDirection={args.orientation === 'horizontal' ? 'column' : 'row'}
      gap={12}
    >
      <span>Обзор</span>
      <Separator {...args} />
      <span>Отзывы</span>
    </Box>
  ),
} satisfies Meta<typeof Separator>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Separator />,
}

const Horizontal: TStory = {}

const Vertical: TStory = {
  args: { orientation: 'vertical' },
}

export { DocsPreview, Horizontal, Vertical }
export default meta
