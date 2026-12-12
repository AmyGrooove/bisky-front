import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { ToggleGroup } from '../core/ToggleGroup'
import { OPTIONS } from './OPTIONS'

const meta = {
  title: 'Shared/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    options: OPTIONS,
    value: ['filter'],
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string[]) => void' } },
    },
    options: {
      control: 'object',
      table: { type: { summary: 'IToggleGroupOption[]' } },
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

    return <ToggleGroup {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof ToggleGroup>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState(['filter'])

    return <ToggleGroup value={value} onChange={setValue} options={OPTIONS} />
  },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const DisabledOption: TStory = {
  args: {
    options: OPTIONS.map((option) => ({
      ...option,
      isDisabled: option.value === 'image',
    })),
  },
}

const WithLabel: TStory = {
  args: { label: 'Показывать в выдаче' },
}

const WithHint: TStory = {
  args: { hintText: 'Можно выбрать несколько вариантов' },
}

export { DocsPreview, Disabled, DisabledOption, WithLabel, WithHint }
export default meta
