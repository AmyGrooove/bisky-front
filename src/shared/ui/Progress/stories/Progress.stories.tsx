import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useEffect, useState } from 'react'
import { Progress } from '../core/Progress'

const meta = {
  title: 'Shared/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 50, max: 100 },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    errorText: { control: 'text', table: { type: { summary: 'string' } } },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    max: {
      control: 'number',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '100' },
      },
    },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
    value: { control: 'number', table: { type: { summary: 'number | null' } } },
  },
} satisfies Meta<typeof Progress>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Progress value={50} />,
}

const Animated: TStory = {
  render: (args) => {
    const [value, setValue] = useState(0)

    useEffect(() => {
      const interval = window.setInterval(() => {
        setValue((current) => (current >= 100 ? 0 : current + 10))
      }, 500)

      return () => {
        window.clearInterval(interval)
      }
    }, [])

    return <Progress {...args} value={(value * (args.max ?? 100)) / 100} />
  },
}

const Indeterminate: TStory = {
  args: { value: null },
}

const Error: TStory = {
  args: {
    errorText: 'Не удалось завершить загрузку',
    value: 40,
  },
}

const ErrorWithHint: TStory = {
  args: {
    errorText: 'Загрузка прервана. Повторите попытку',
    hintText: 'Осталось около двух минут',
    value: 40,
  },
}

const WithLabel: TStory = {
  args: { label: 'Загрузка файлов' },
}

const WithHint: TStory = {
  args: { hintText: 'Завершится примерно через 2 минуты' },
}

export {
  DocsPreview,
  Animated,
  Indeterminate,
  Error,
  ErrorWithHint,
  WithLabel,
  WithHint,
}
export default meta
