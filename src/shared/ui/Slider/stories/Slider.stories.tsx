import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Slider } from '../core/Slider'

const meta = {
  title: 'Shared/Slider',
  component: Slider,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    max: 100,
    min: 0,
    step: 1,
    value: 0,
    onChange: fn(),
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: number) => void' } },
    },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    errorText: { control: 'text', table: { type: { summary: 'string' } } },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    max: {
      control: 'number',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '100' },
      },
    },
    min: {
      control: 'number',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    step: {
      control: 'number',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    value: { control: 'number', table: { type: { summary: 'number' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: number) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Slider {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Slider>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState(0)

    return <Slider value={value} onChange={setValue} label="Уровень" />
  },
}

const WithLabel: TStory = {
  args: { label: 'Значение' },
}

const WithHint: TStory = {
  args: { hintText: 'Выберите значение от 0 до 100' },
}

const WithError: TStory = {
  args: { errorText: 'Выберите корректное значение' },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, WithLabel, WithHint, WithError, Disabled }
export default meta
