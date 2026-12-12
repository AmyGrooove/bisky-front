import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Textarea } from '../core/Textarea'

const meta = {
  title: 'Shared/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    value: '',
  },
  argTypes: {
    className: { control: 'text' },
    onBlur: { control: false },
    onChange: { control: false },
    onFocus: { control: false },
    placeholder: { control: 'text' },
    ref: { control: false },
    value: { control: 'text' },
    errorText: { control: 'text', table: { type: { summary: 'string' } } },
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

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <Textarea {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof Textarea>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState('')

    return <Textarea value={value} onChange={setValue} label="Описание" />
  },
}

const WithLabel: TStory = {
  args: { label: 'Описание' },
}

const WithHint: TStory = {
  args: { hintText: 'Расскажите, что объединяет эти тайтлы' },
}

const WithPlaceholder: TStory = {
  args: { placeholder: 'О чём эта коллекция?' },
}

const WithError: TStory = {
  args: { errorText: 'Добавьте описание' },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const ResizableWidth: TStory = {
  args: {
    label: 'Автоматическая высота',
    hintText: 'Измените ширину поля за правый нижний угол',
    value:
      'Высота поля зависит от количества строк. Сузьте поле, чтобы увидеть, как текст переносится на новые строки. Когда поле достигнет максимальной высоты, появится прокрутка',
  },
  decorators: [
    (Story) => {
      return (
        <div
          style={{
            maxWidth: '100%',
            minWidth: 160,
            overflow: 'auto',
            resize: 'horizontal',
            width: 480,
          }}
        >
          <Story />
        </div>
      )
    },
  ],
}

export {
  DocsPreview,
  WithLabel,
  WithHint,
  WithPlaceholder,
  WithError,
  Disabled,
  ResizableWidth,
}
export default meta
