import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { OtpInput } from '../core/OtpInput'

const meta = {
  title: 'Shared/OtpInput',
  component: OtpInput,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: () => {},
    value: '',
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    value: {
      control: false,
      table: { type: { summary: 'string' } },
    },
    className: { control: 'text' },
    isDisabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  render: (args) => {
    const [value, setValue] = useState(args.value)

    return <OtpInput {...args} onChange={setValue} value={value} />
  },
} satisfies Meta<typeof OtpInput>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [value, setValue] = useState('')

    return <OtpInput onChange={setValue} value={value} />
  },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Disabled }
export default meta
