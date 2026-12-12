import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Box } from '@shared/ui/Box'
import { AuthorBadge } from '../core/AuthorBadge'
import { DEMO_AUTHOR } from './DEMO_AUTHOR'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Entities/User/AuthorBadge',
  component: AuthorBadge,
  tags: ['autodocs'],
  args: {
    data: DEMO_AUTHOR,
    isCurrentUser: false,
    variant: 'big',
  },
  argTypes: {
    data: { control: 'object' },
    className: { control: 'text' },
    isCurrentUser: {
      control: 'boolean',
      table: { defaultValue: { summary: 'false' } },
    },
    variant: {
      control: 'radio',
      options: VARIANTS,
      table: { defaultValue: { summary: 'big' } },
    },
  },
} satisfies Meta<typeof AuthorBadge>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <AuthorBadge data={DEMO_AUTHOR} />,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12}>
      {VARIANTS.map((variant) => (
        <AuthorBadge {...args} key={variant} variant={variant} />
      ))}
    </Box>
  ),
}

const WithoutAvatar: TStory = {
  args: {
    data: {
      ...DEMO_AUTHOR,
      avatarUrl: null,
    },
  },
}

const CurrentUser: TStory = {
  args: { isCurrentUser: true },
}

export { DocsPreview, Sizes, WithoutAvatar, CurrentUser }
export default meta
