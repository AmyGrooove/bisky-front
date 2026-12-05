import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { SingleCheckbox } from '../core/SingleCheckbox'

const meta = {
  title: 'Shared/SingleCheckbox',
  component: SingleCheckbox,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    label: 'Получать уведомления на почту',
    onChange: () => {},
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
    const [isChecked, setIsChecked] = useState(args.isChecked)

    return (
      <SingleCheckbox
        className={args.className}
        hintText={args.hintText}
        isDisabled={args.isDisabled}
        label={args.label}
        onChange={setIsChecked}
        ref={args.ref}
        isChecked={isChecked}
      />
    )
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

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Disabled }
export default meta
