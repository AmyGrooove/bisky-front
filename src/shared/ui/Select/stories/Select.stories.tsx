import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Select } from '../core/Select'
import { DENSITY_OPTIONS } from './DENSITY_OPTIONS'

const meta = {
  title: 'Shared/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    options: DENSITY_OPTIONS,
    value: null,
  },
  argTypes: {
    className: { control: 'text' },
    onChange: { control: false },
    options: { control: 'object' },
    ref: { control: false },
    value: { control: 'text' },
    errorText: { control: 'text', table: { type: { summary: 'string' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    icon: {
      control: 'select',
      options: ['search', 'eye', 'info'],
      table: { type: { summary: 'TIconName' } },
    },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isRequired: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    placeholder: { control: 'text', table: { type: { summary: 'string' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: string | null) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Select {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Select>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState<string | null>(null)

    return (
      <Select
        value={value}
        onChange={setValue}
        label="Плотность"
        options={DENSITY_OPTIONS}
      />
    )
  },
}

const WithLabel: TStory = {
  args: { label: 'Плотность' },
}

const WithHint: TStory = {
  args: { hintText: 'Плотность задаёт расстояние между строками' },
}

const WithPlaceholder: TStory = {
  args: { placeholder: 'Выберите плотность' },
}

const WithError: TStory = {
  args: { errorText: 'Выберите один из вариантов' },
}

const WithIcon: TStory = {
  args: { icon: 'search' },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const DisabledWithValue: TStory = {
  args: {
    isDisabled: true,
    value: 'default',
  },
}

const DisabledOption: TStory = {
  args: {
    options: DENSITY_OPTIONS.map((option) => ({
      ...option,
      isDisabled: option.value === 'comfortable',
    })),
  },
}

const Required: TStory = {
  args: { isRequired: true },
}

export {
  DocsPreview,
  WithLabel,
  WithHint,
  WithPlaceholder,
  WithError,
  WithIcon,
  Disabled,
  DisabledWithValue,
  DisabledOption,
  Required,
}
export default meta
