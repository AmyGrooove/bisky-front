import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { SingleCheckbox } from '../core/SingleCheckbox'

const meta = {
  title: 'Shared/SingleCheckbox',
  component: SingleCheckbox,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    label: 'Получать уведомления на почту',
    onChange: fn(),
    isChecked: false,
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(isChecked: boolean) => void' } },
    },
    isChecked: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    hintText: { control: 'text', table: { type: { summary: 'string' } } },
    isDisabled: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLDivElement>' } },
    },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handleChange = (isChecked: boolean) => {
      args.onChange(isChecked)
      updateArgs({ isChecked })
    }

    return <SingleCheckbox {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof SingleCheckbox>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [isChecked, setIsChecked] = useState(false)

    return (
      <SingleCheckbox
        isChecked={isChecked}
        onChange={setIsChecked}
        label="Получать уведомления на почту"
      />
    )
  },
}

const Default: TStory = {}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Default, Disabled }
export default meta
