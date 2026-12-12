import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { fn } from 'storybook/test'
import { UploadField } from '../core/UploadField'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Shared/UploadField',
  component: UploadField,
  tags: ['autodocs'],
  args: {
    isDisabled: false,
    onChange: fn(),
    variant: 'big',
  },
  argTypes: {
    accept: { control: 'text', table: { type: { summary: 'string' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onChange: {
      control: false,
      table: { type: { summary: '(file: File) => void' } },
    },
    variant: {
      control: 'radio',
      options: VARIANTS,
      table: {
        type: { summary: "'big' | 'small' | 'mini'" },
        defaultValue: { summary: 'big' },
      },
    },
  },
} satisfies Meta<typeof UploadField>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <UploadField onChange={fn()} />,
}

const Variants: TStory = {
  render: (args) => (
    <Box flexDirection="column" gap={12}>
      {VARIANTS.map((variant) => (
        <UploadField {...args} key={variant} variant={variant} />
      ))}
    </Box>
  ),
}

const ImagesOnly: TStory = {
  args: { accept: 'image/*' },
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

export { DocsPreview, Variants, ImagesOnly, Disabled }
export default meta
