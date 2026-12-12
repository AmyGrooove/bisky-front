import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Kbd } from '../core/Kbd'

const meta = {
  title: 'Shared/Kbd',
  component: Kbd,
  tags: ['autodocs'],
  args: { children: 'Ctrl' },
  argTypes: {
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    render: {
      control: false,
      table: { type: { summary: 'useRender.ComponentProps<"kbd">["render"]' } },
    },
  },
} satisfies Meta<typeof Kbd>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Kbd>Ctrl</Kbd>,
}

const Modifiers: TStory = {
  render: () => (
    <Box alignItems="center" gap={4}>
      <Kbd>⌘</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>⌥</Kbd>
      <Kbd>⌃</Kbd>
    </Box>
  ),
}

const Shortcut: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={4}>
      <Kbd {...args} />
      <span>+</span>
      <Kbd>B</Kbd>
    </Box>
  ),
}

const InButton: TStory = {
  render: () => (
    <Button>
      Подтвердить
      <Kbd>⏎</Kbd>
    </Button>
  ),
}

export { DocsPreview, Modifiers, Shortcut, InButton }
export default meta
