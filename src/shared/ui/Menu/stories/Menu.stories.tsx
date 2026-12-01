import { Button } from '@shared/ui/Button'
import { useState } from 'react'
import { fn } from 'storybook/test'
import { Menu } from '../core/Menu'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import type { TMenuItem } from '../types/TMenuItem'

const MENU_ITEMS = [
  { label: 'Просмотреть', icon: 'eye', onSelect: fn() },
  { label: 'Скачать', icon: 'download', onSelect: fn() },
] as const satisfies readonly TMenuItem[]

const meta = {
  title: 'Shared/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    align: 'start',
    children: <Button>Открыть меню</Button>,
    iconPosition: 'start',
    items: MENU_ITEMS,
    onOpenChange: fn(),
    side: 'bottom',
  },
  argTypes: {
    align: {
      control: { type: 'radio' },
      options: ['start', 'center', 'end'],
      table: { defaultValue: { summary: 'start' } },
    },
    children: {
      control: false,
      table: { type: { summary: 'ReactElement' } },
    },
    className: {
      control: 'text',
    },
    iconPosition: {
      control: { type: 'radio' },
      options: ['start', 'end'],
      table: { defaultValue: { summary: 'start' } },
    },
    isOpen: {
      control: false,
    },
    items: {
      control: false,
      table: { type: { summary: 'readonly TMenuItem[]' } },
    },
    onOpenChange: {
      control: false,
      table: { type: { summary: '(isOpen: boolean) => void' } },
    },
    side: {
      control: { type: 'radio' },
      options: ['top', 'right', 'bottom', 'left'],
      table: { defaultValue: { summary: 'bottom' } },
    },
  },
} satisfies Meta<typeof Menu>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Default: TStory = {
  name: 'По умолчанию',
}

const ActiveItem: TStory = {
  name: 'Активный пункт',
  args: {
    items: [{ ...MENU_ITEMS[0], isActive: true }, MENU_ITEMS[1]],
  },
}

const DisabledItem: TStory = {
  name: 'Отключённый пункт',
  args: {
    items: [MENU_ITEMS[0], { ...MENU_ITEMS[1], isDisabled: true }],
  },
}

const TrailingIcons: TStory = {
  name: 'Иконки справа',
  args: {
    iconPosition: 'end',
  },
}

const KeepOpenOnSelect: TStory = {
  name: 'Выбор без закрытия',
  args: {
    items: [{ ...MENU_ITEMS[0], isCloseOnSelect: false }, MENU_ITEMS[1]],
  },
}

const InitiallyOpen: TStory = {
  name: 'Открыто при загрузке',
  args: {
    isOpen: true,
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen ?? false)

    const handleOpenChange = (isNextOpen: boolean) => {
      setIsOpen(isNextOpen)
      args.onOpenChange?.(isNextOpen)
    }

    return <Menu {...args} isOpen={isOpen} onOpenChange={handleOpenChange} />
  },
}

export {
  ActiveItem,
  Default,
  DisabledItem,
  DocsPreview,
  InitiallyOpen,
  KeepOpenOnSelect,
  TrailingIcons,
}
export default meta
