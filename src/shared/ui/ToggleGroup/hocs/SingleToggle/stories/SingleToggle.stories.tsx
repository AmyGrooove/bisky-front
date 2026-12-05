import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { SingleToggle } from '../core/SingleToggle'

const meta = {
  title: 'Shared/SingleToggle',
  component: SingleToggle,
  tags: ['autodocs'],
  args: {
    icon: 'filter',
    isDisabled: false,
    label: 'Показывать фильтры',
    onChange: () => {},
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
    const [isPressed, setIsPressed] = useState(args.isPressed)

    return (
      <SingleToggle
        className={args.className}
        hintText={args.hintText}
        icon={args.icon}
        isDisabled={args.isDisabled}
        label={args.label}
        onChange={setIsPressed}
        ref={args.ref}
        isPressed={isPressed}
      />
    )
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

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Disabled }
export default meta
