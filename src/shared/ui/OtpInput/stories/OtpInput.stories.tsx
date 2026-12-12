import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { OtpInput } from '../core/OtpInput'

const meta = {
  title: 'Shared/OtpInput',
  component: OtpInput,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    value: '',
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(value: string) => void' } },
    },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLInputElement>' } },
    },
    value: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text' },
    isDisabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (value: string) => {
      args.onChange(value)
      updateArgs({ value })
    }

    return <OtpInput {...args} onChange={handleChange} />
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

const Default: TStory = {}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Default, Disabled }
export default meta
