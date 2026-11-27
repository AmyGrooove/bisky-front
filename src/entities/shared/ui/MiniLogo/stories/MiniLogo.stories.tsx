import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { MiniLogo } from '../index'

const meta = {
  title: 'Entities/Shared/MiniLogo',
  component: MiniLogo,
  tags: ['autodocs'],
  parameters: { nextjs: { appDirectory: true } },
  args: {
    size: 'medium',
  },
  argTypes: {
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    size: {
      control: { type: 'radio' },
      options: ['small', 'medium', 'large'],
      table: {
        type: { summary: '"small" | "medium" | "large"' },
        defaultValue: { summary: 'medium' },
      },
    },
  },
} satisfies Meta<typeof MiniLogo>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Header: TStory = {
  name: 'Для шапки',
  args: { size: 'large' },
}

const Footer: TStory = {
  name: 'Для подвала',
  args: { size: 'small' },
}

export { DocsPreview, Header, Footer }
export default meta
