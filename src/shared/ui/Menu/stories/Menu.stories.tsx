import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Menu } from '../core/Menu'
import { MENU_ITEMS } from './MENU_ITEMS'

const meta = {
  title: 'Shared/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    align: 'start',
    children: <button type="button">Открыть меню</button>,
    iconPosition: 'start',
    items: MENU_ITEMS,
    onOpenChange: fn(),
    side: 'bottom',
  },
  argTypes: {
    align: {
      control: 'radio',
      options: ['start', 'center', 'end'],
      table: { defaultValue: { summary: 'start' } },
    },
    children: { control: false, table: { type: { summary: 'ReactElement' } } },
    className: { control: 'text' },
    iconPosition: {
      control: 'radio',
      options: ['start', 'end'],
      table: { defaultValue: { summary: 'start' } },
    },
    isOpen: { control: false },
    items: {
      control: false,
      table: { type: { summary: 'readonly TMenuItem[]' } },
    },
    onOpenChange: {
      control: false,
      table: { type: { summary: '(isOpen: boolean) => void' } },
    },
    side: {
      control: 'radio',
      options: ['top', 'right', 'bottom', 'left'],
      table: { defaultValue: { summary: 'bottom' } },
    },
  },
} satisfies Meta<typeof Menu>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Menu items={MENU_ITEMS}>
      <button type="button">Открыть меню</button>
    </Menu>
  ),
}

const ActiveItem: TStory = {
  args: { items: [{ ...MENU_ITEMS[0], isActive: true }, MENU_ITEMS[1]] },
}

const DisabledItem: TStory = {
  args: { items: [MENU_ITEMS[0], { ...MENU_ITEMS[1], isDisabled: true }] },
}

const TrailingIcons: TStory = {
  args: { iconPosition: 'end' },
}

const KeepOpenOnSelect: TStory = {
  args: {
    items: [{ ...MENU_ITEMS[0], isCloseOnSelect: false }, MENU_ITEMS[1]],
  },
}

const InitiallyOpen: TStory = {
  args: { isOpen: true },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleOpenChange = (isOpen: boolean) => {
      args.onOpenChange?.(isOpen)
      updateArgs({ isOpen })
    }

    return <Menu {...args} onOpenChange={handleOpenChange} />
  },
}

export {
  DocsPreview,
  ActiveItem,
  DisabledItem,
  TrailingIcons,
  KeepOpenOnSelect,
  InitiallyOpen,
}
export default meta
