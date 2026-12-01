import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { MiniLogo } from '../core/MiniLogo'

const meta = {
  title: 'Entities/Shared/MiniLogo',
  component: MiniLogo,
  tags: ['autodocs'],
  parameters: { nextjs: { appDirectory: true } },
  args: {
    variant: 'big',
    isDisabled: false,
  },
  argTypes: {
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    variant: {
      control: { type: 'radio' },
      options: ['small', 'big'],
      table: {
        type: { summary: '"small" | "big"' },
        defaultValue: { summary: 'big' },
      },
    },
    isDisabled: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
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
  args: { variant: 'big' },
}

const Footer: TStory = {
  name: 'Для подвала',
  args: { variant: 'small' },
}

const Disabled: TStory = {
  name: 'С флагом isDisabled',
  args: { isDisabled: true },
}

const OnlyIcon: TStory = {
  name: 'С флагом isOnlyIcon',
  args: { isOnlyIcon: true },
}

export { DocsPreview, Header, Footer, Disabled, OnlyIcon }
export default meta
