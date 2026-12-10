import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { MiniLogo } from '../core/MiniLogo'

const meta = {
  title: 'Entities/Shared/MiniLogo',
  component: MiniLogo,
  tags: ['autodocs'],
  args: {
    size: 'medium',
    isDisabled: false,
    isOnlyIcon: false,
  },
  argTypes: {
    className: {
      control: 'text',
    },
    size: {
      control: 'radio',
      options: ['small', 'medium', 'big'],
      table: { defaultValue: { summary: 'medium' } },
    },
    isDisabled: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    isOnlyIcon: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof MiniLogo>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <MiniLogo />,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" flexWrap="wrap" gap={12}>
      <MiniLogo {...args} size="small" />
      <MiniLogo {...args} size="medium" />
      <MiniLogo {...args} size="big" />
    </Box>
  ),
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const OnlyIcon: TStory = {
  args: { isOnlyIcon: true },
}

export { DocsPreview, Sizes, Disabled, OnlyIcon }
export default meta
