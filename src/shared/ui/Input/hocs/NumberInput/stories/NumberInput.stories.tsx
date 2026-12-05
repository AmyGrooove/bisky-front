import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { NumberInput } from '../core/NumberInput'

const meta = {
  title: 'Shared/NumberInput',
  component: NumberInput,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    label: 'Количество',
    onChange: () => {},
    placeholder: 'Введите число',
    value: 14235324,
  },
  argTypes: {
    autoComplete: { control: 'text', table: { type: { summary: 'string' } } },
    isLabelVisuallyHidden: {
      control: 'boolean',
      table: { type: { summary: 'boolean' } },
    },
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
      description:
        'Вводятся целые числа от 0 до Number.MAX_SAFE_INTEGER. Переполнение отклоняется, пустое поле возвращает null.',
    },
  },
  render: (args) => {
    const [value, setValue] = useState<number | null>(args.value)

    return <NumberInput {...args} onChange={setValue} value={value} />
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
    hintText: 'Попробуйте дописать цифру: значение должно остаться прежним.',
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
