import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { fn } from 'storybook/test'
import { UploadField } from '../core/UploadField'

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
    accept: {
      control: { type: 'text' },
      table: { type: { summary: 'string' } },
    },
    className: {
      control: { type: 'text' },
      table: { type: { summary: 'string' } },
    },
    isDisabled: {
      control: { type: 'boolean' },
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
      control: { type: 'radio' },
      options: ['big', 'small', 'mini'],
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
  render: (args) => {
    return (
      <Box flexDirection="column" gap={12}>
        <UploadField {...args} variant="big" />
        <UploadField {...args} variant="small" />
        <UploadField {...args} variant="mini" />
      </Box>
    )
  },
}

const ImagesOnly: TStory = {
  args: {
    accept: 'image/*',
  },
}

const Disabled: TStory = {
  args: {
    isDisabled: true,
  },
}

export { DocsPreview, Variants, ImagesOnly, Disabled }
export default meta
