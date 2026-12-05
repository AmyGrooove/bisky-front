import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Tabs } from '../core/Tabs'

const TAB_ITEMS = [
  {
    value: 'overview',
    label: 'Обзор',
  },
  {
    value: 'activity',
    label: 'Активность',
  },
  {
    value: 'settings',
    label: 'Настройки',
  },
]

const meta = {
  title: 'Shared/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    items: TAB_ITEMS,
    onChange: () => {},
    value: 'overview',
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
    items: {
      control: { type: 'object' },
      table: {
        type: { summary: 'ITabItem[]' },
      },
    },
    value: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState(args.value)

    return <Tabs {...args} onChange={setValue} value={value} />
  },
} satisfies Meta<typeof Tabs>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState('overview')

    return <Tabs value={value} onChange={setValue} items={TAB_ITEMS} />
  },
}

const Disabled: TStory = {
  args: {
    items: [
      {
        value: 'overview',
        label: 'Обзор',
      },
      {
        value: 'disabled',
        label: 'Недоступно',
        isDisabled: true,
      },
      {
        value: 'settings',
        label: 'Настройки',
      },
    ],
  },
}

const WithIcons: TStory = {
  args: {
    items: [
      {
        value: 'overview',
        label: 'Обзор',
        icon: 'eye',
      },
      {
        value: 'activity',
        label: 'Активность',
        icon: 'info',
      },
      {
        value: 'settings',
        label: 'Настройки',
        icon: 'filter',
      },
    ],
  },
}

export { DocsPreview, Disabled, WithIcons }
export default meta
