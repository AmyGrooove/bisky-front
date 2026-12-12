import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { SingleToggle } from '../core/SingleToggle'

const meta = {
  title: 'Shared/SingleToggle',
  component: SingleToggle,
  tags: ['autodocs'],
  args: {
    icon: 'filter',
    isDisabled: false,
    label: 'Показывать фильтры',
    onChange: fn(),
    isPressed: false,
  },
  argTypes: {
    onChange: {
      control: false,
      table: { type: { summary: '(isPressed: boolean) => void' } },
    },
    isPressed: { control: 'boolean', table: { type: { summary: 'boolean' } } },
    label: { control: 'text', table: { type: { summary: 'string' } } },
    icon: { control: 'select', options: ['filter', 'search', 'check'] },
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

    const handleChange = (isPressed: boolean) => {
      args.onChange(isPressed)
      updateArgs({ isPressed })
    }

    return <SingleToggle {...args} onChange={handleChange} />
  },
} satisfies Meta<typeof SingleToggle>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [isPressed, setIsPressed] = useState(false)

    return (
      <SingleToggle
        isPressed={isPressed}
        onChange={setIsPressed}
        label="Показывать фильтры"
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
