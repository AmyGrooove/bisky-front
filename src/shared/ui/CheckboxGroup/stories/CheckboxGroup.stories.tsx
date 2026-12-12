import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { CheckboxGroup } from '../core/CheckboxGroup'
import { OPTIONS } from './OPTIONS'

const meta = {
  title: 'Shared/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    options: OPTIONS,
    value: ['email'],
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string[]) => void' } },
    },
    options: {
      control: 'object',
      table: { type: { summary: 'ICheckboxGroupOption[]' } },
    },
    value: { control: 'object', table: { type: { summary: 'string[]' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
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

    const handleChange = (value: string[]) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <CheckboxGroup {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof CheckboxGroup>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState(['email'])

    return <CheckboxGroup value={value} onChange={setValue} options={OPTIONS} />
  },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const DisabledOption: TStory = {
  args: {
    options: OPTIONS.map((option) => ({
      ...option,
      isDisabled: option.value === 'push',
    })),
  },
}

const WithLabel: TStory = {
  args: { label: 'Настройки уведомлений' },
}

const WithHint: TStory = {
  args: { hintText: 'Можно изменить позже в настройках профиля' },
}

export { DocsPreview, Disabled, DisabledOption, WithLabel, WithHint }
export default meta
