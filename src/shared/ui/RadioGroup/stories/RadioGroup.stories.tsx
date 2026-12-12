import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { RadioGroup } from '../core/RadioGroup'
import { OPTIONS } from './OPTIONS'

const meta = {
  title: 'Shared/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    options: OPTIONS,
    value: 'default',
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    options: {
      control: 'object',
      table: { type: { summary: 'IRadioGroupOption[]' } },
    },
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
    value: {
      control: 'select',
      options: OPTIONS.map((option) => option.value),
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'default' },
      },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <RadioGroup {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof RadioGroup>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState('default')

    return <RadioGroup value={value} onChange={setValue} options={OPTIONS} />
  },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const DisabledOption: TStory = {
  args: {
    options: OPTIONS.map((option) => ({
      ...option,
      isDisabled: option.value === 'comfortable',
    })),
  },
}

const WithLabel: TStory = {
  args: { label: 'Плотность списка' },
}

const WithHint: TStory = {
  args: { hintText: 'Можно изменить позже' },
}

export { DocsPreview, Disabled, DisabledOption, WithLabel, WithHint }
export default meta
