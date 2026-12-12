import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { NumberInput } from '../core/NumberInput'

const meta = {
  title: 'Shared/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    isPlaceholderVisibleOnFocus: false,
    label: 'Количество',
    onChange: fn(),
    placeholder: 'Введите число',
    value: 42,
  },
  argTypes: {
    isPlaceholderVisibleOnFocus: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    autoComplete: { control: 'text', table: { type: { summary: 'string' } } },
    name: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text' },
    errorText: { control: 'text' },
    hintText: { control: 'text' },
    icon: {
      control: 'select',
      options: ['search', 'eye', 'info'],
    },
    isDisabled: { control: 'boolean' },
    label: { control: 'text' },
    onBlur: { control: false },
    onChange: { control: false },
    onFocus: { control: false },
    placeholder: { control: 'text' },
    ref: { control: false },
    value: {
      control: {
        type: 'number',
        min: 0,
        max: Number.MAX_SAFE_INTEGER,
        step: 1,
      },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: number | null) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <NumberInput {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof NumberInput>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState<number | null>(null)

    return <NumberInput value={value} onChange={setValue} label="Количество" />
  },
}

const MaximumSafeInteger: TStory = {
  args: {
    hintText: 'Достигнуто максимальное целое число, которое можно ввести',
    value: Number.MAX_SAFE_INTEGER,
  },
}

const Empty: TStory = {
  args: { value: null },
}

const Zero: TStory = {
  args: { value: 0 },
}

export { DocsPreview, MaximumSafeInteger, Empty, Zero }
export default meta
