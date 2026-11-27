import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { AuthorBadge } from '../core/AuthorBadge'

const meta = {
  title: 'Entities/User/AuthorBadge',
  component: AuthorBadge,
  tags: ['autodocs'],
  parameters: { nextjs: { appDirectory: true } },
  args: {
    data: {
      userId: '507f1f77bcf86cd799439011',
      displayName: 'lunar_fox',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
    },
    isCurrentUser: false,
    variant: 'big',
  },
  argTypes: {
    data: {
      control: { type: 'object' },
      table: {
        type: { summary: 'IAuthorBadgeProps["data"]' },
      },
    },
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    isCurrentUser: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    variant: {
      control: { type: 'radio' },
      options: ['small', 'medium', 'big'],
      table: {
        type: { summary: '"small" | "medium" | "big"' },
        defaultValue: { summary: 'big' },
      },
    },
  },
} satisfies Meta<typeof AuthorBadge>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Sizes: TStory = {
  name: 'Размеры',
  render: (args) => {
    return (
      <Box alignItems="center" gap={12}>
        <AuthorBadge {...args} variant="small" />
        <AuthorBadge {...args} variant="medium" />
        <AuthorBadge {...args} variant="big" />
      </Box>
    )
  },
}

const WithoutAvatar: TStory = {
  name: 'Без аватарки',
  args: {
    data: {
      ...meta.args.data,
      avatarUrl: null,
    },
  },
}

const CurrentUser: TStory = {
  name: 'Текущий пользователь',
  args: { isCurrentUser: true, variant: 'medium' },
}

export { DocsPreview, Sizes, WithoutAvatar, CurrentUser }
export default meta
