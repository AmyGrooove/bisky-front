import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, fn } from 'storybook/test'
import { CopyText } from '../index'

const meta = {
  title: 'Shared/CopyText',
  component: CopyText,
  tags: ['autodocs'],
  args: {
    value: '  Код <BISKY>-2026  ',
    variant: 'input',
    isIconVisible: true,
  },
  argTypes: {
    value: {
      control: 'text',
    },
    variant: {
      control: 'radio',
      options: ['input', 'button', 'text'],
    },
    isIconVisible: {
      control: 'boolean',
      table: { defaultValue: { summary: 'true' } },
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const writeText = fn<Clipboard['writeText']>().mockResolvedValue(undefined)
    const originalClipboard = Object.getOwnPropertyDescriptor(
      navigator,
      'clipboard',
    )
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })

    try {
      const control = canvas.getByRole('button')
      await expect(control).toHaveAttribute('type', 'button')
      await expect(Boolean(control.querySelector('svg'))).toBe(
        args.isIconVisible ?? true,
      )

      await userEvent.click(control)
      await expect(writeText).toHaveBeenCalledTimes(1)
      await expect(writeText).toHaveBeenLastCalledWith(args.value)

      await expect(control).toHaveFocus()
      await userEvent.keyboard('{Enter}[Space]')
      await expect(writeText).toHaveBeenCalledTimes(3)
      await expect(writeText).toHaveBeenLastCalledWith(args.value)
    } finally {
      if (originalClipboard === undefined) {
        Reflect.deleteProperty(navigator, 'clipboard')
      } else {
        Object.defineProperty(navigator, 'clipboard', originalClipboard)
      }
    }
  },
} satisfies Meta<typeof CopyText>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <CopyText value="Код BISKY-2026" variant="input" />,
}

const Input: TStory = {}

const Button: TStory = {
  args: { variant: 'button' },
}

const Text: TStory = {
  args: { variant: 'text' },
}

const WithoutIcon: TStory = {
  args: { isIconVisible: false },
}

export { DocsPreview, Input, Button, Text, WithoutIcon }
export default meta
