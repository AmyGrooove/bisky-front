import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Input } from '../core/Input'

const meta = {
  title: 'Shared/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: () => {},
    type: 'text',
    value: '',
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    value: { control: 'text', table: { type: { summary: 'string' } } },
    autoComplete: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    isLabelVisuallyHidden: {
      control: 'boolean',
      table: { type: { summary: 'boolean' } },
    },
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
    label: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    hintText: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    errorText: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    icon: {
      control: { type: 'select' },
      options: ['search', 'eye', 'info'],
      table: {
        type: { summary: 'TIconName' },
      },
    },
    isDisabled: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    type: {
      control: { type: 'radio' },
      options: ['text', 'password'],
      table: {
        type: { summary: 'TInputType' },
        defaultValue: { summary: 'text' },
      },
    },
  },
  render: (args) => {
    const [value, setValue] = useState(args.value)

    return <Input {...args} onChange={setValue} value={value} />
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
  args: {
    label: 'Email',
  },
}

const WithHint: TStory = {
  args: {
    hintText: 'Мы не отправляем спам.',
  },
}

const WithPlaceholder: TStory = {
  args: {
    placeholder: 'Найти аниме',
  },
}

const WithIcon: TStory = {
  args: {
    icon: 'search',
  },
}

const WithError: TStory = {
  args: {
    errorText: 'Введите корректный email.',
  },
}

const Password: TStory = {
  args: {
    type: 'password',
  },
}

const Disabled: TStory = {
  args: {
    isDisabled: true,
  },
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
