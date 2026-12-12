import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Switch } from '../core/Switch'

const meta = {
  title: 'Shared/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    label: 'Уведомления',
    onChange: fn(),
    isChecked: false,
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(isChecked: boolean) => void' } },
    },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    isChecked: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    label: { control: 'text', table: { type: { summary: 'string' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (isChecked: boolean) => {
      args.onChange(isChecked)
      updateArgs({ isChecked })
    }

    return <Switch {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Switch>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [isChecked, setIsChecked] = useState(false)

    return (
      <Switch
        isChecked={isChecked}
        onChange={setIsChecked}
        label="Уведомления"
      />
    )
  },
}

const Disabled: TStory = { args: { isDisabled: true } }

const DisabledChecked: TStory = { args: { isDisabled: true, isChecked: true } }

const WithHint: TStory = {
  args: { hintText: 'Присылать уведомления о новых сообщениях' },
}

export { DocsPreview, Disabled, DisabledChecked, WithHint }
export default meta
