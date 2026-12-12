import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Dropdown } from '../core/Dropdown'

const meta = {
  title: 'Shared/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  args: {
    align: 'center',
    children: <button type="button">Открыть список</button>,
    content: 'Содержимое выпадающего списка',
    isDisabled: false,
    side: 'bottom',
  },
  argTypes: {
    align: {
      control: 'radio',
      options: ['start', 'center', 'end'],
      table: {
        type: { summary: 'TDropdownAlign' },
        defaultValue: { summary: 'center' },
      },
    },
    children: { control: false, table: { type: { summary: 'ReactElement' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    content: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isOpen: { control: false, table: { type: { summary: 'boolean' } } },
    onOpenChange: {
      control: false,
      table: { type: { summary: '(isOpen: boolean) => void' } },
    },
    side: {
      control: 'radio',
      options: ['top', 'right', 'bottom', 'left'],
      table: {
        type: { summary: 'TDropdownSide' },
        defaultValue: { summary: 'bottom' },
      },
    },
  },
} satisfies Meta<typeof Dropdown>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Dropdown content="Содержимое выпадающего списка">
      <button type="button">Открыть список</button>
    </Dropdown>
  ),
}

const Default: TStory = {}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const OpenedExternally: TStory = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <Box alignItems="center" gap={8}>
        <Button isDisabled={args.isDisabled} onClick={() => setIsOpen(true)}>
          Открыть снаружи
        </Button>
        <Dropdown {...args} isOpen={isOpen} onOpenChange={setIsOpen} />
      </Box>
    )
  },
}

export { DocsPreview, Default, Disabled, OpenedExternally }
export default meta
