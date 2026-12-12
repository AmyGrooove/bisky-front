import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Tabs } from '../core/Tabs'
import { TAB_ITEMS } from './TAB_ITEMS'

const meta = {
  title: 'Shared/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    items: TAB_ITEMS,
    onChange: fn(),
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
    items: { control: 'object', table: { type: { summary: 'ITabItem[]' } } },
    value: { control: 'text', table: { type: { summary: 'string' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Tabs {...args} onChange={handleChange} />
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
    items: TAB_ITEMS.map((item) => ({
      ...item,
      isDisabled: item.value === 'activity',
    })),
  },
}

const WithIcons: TStory = {
  args: {
    items: [
      { ...TAB_ITEMS[0], icon: 'eye' },
      { ...TAB_ITEMS[1], icon: 'info' },
      { ...TAB_ITEMS[2], icon: 'filter' },
    ],
  },
}

export { DocsPreview, Disabled, WithIcons }
export default meta
