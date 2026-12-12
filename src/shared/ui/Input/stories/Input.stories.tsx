import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Input } from '../core/Input'

const meta = {
  title: 'Shared/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    isPlaceholderVisibleOnFocus: false,
    onChange: fn(),
    type: 'text',
    value: '',
  },
  argTypes: {
    isPlaceholderVisibleOnFocus: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    value: { control: 'text', table: { type: { summary: 'string' } } },
    autoComplete: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    name: { control: 'text', table: { type: { summary: 'string' } } },
    onBlur: {
      control: false,
      table: { type: { summary: 'FocusEventHandler<HTMLInputElement>' } },
    },
    onFocus: {
      control: false,
      table: { type: { summary: 'FocusEventHandler<HTMLInputElement>' } },
    },
    placeholder: { control: 'text', table: { type: { summary: 'string' } } },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    errorText: { control: 'text', table: { type: { summary: 'string' } } },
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
    type: {
      control: 'radio',
      options: ['text', 'password'],
      table: {
        type: { summary: 'TInputType' },
        defaultValue: { summary: 'text' },
      },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Input {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Input>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState('')

    return <Input value={value} onChange={setValue} label="Текст" />
  },
}

const WithLabel: TStory = {
  args: { label: 'Электронная почта' },
}

const WithHint: TStory = {
  args: { hintText: 'На эту почту придёт код подтверждения' },
}

const WithPlaceholder: TStory = {
  args: { placeholder: 'Найти аниме' },
}

const WithIcon: TStory = {
  args: { icon: 'search' },
}

const WithError: TStory = {
  args: { errorText: 'Проверьте адрес электронной почты' },
}

const Password: TStory = {
  args: { type: 'password' },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export {
  DocsPreview,
  WithLabel,
  WithHint,
  WithPlaceholder,
  WithIcon,
  WithError,
  Password,
  Disabled,
}
export default meta
