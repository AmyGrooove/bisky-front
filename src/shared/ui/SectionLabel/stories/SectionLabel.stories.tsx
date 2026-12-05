import { fn } from 'storybook/test'
import { SectionLabel } from '../core/SectionLabel'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

const meta = {
  title: 'Shared/SectionLabel',
  component: SectionLabel,
  tags: ['autodocs'],
  parameters: { nextjs: { appDirectory: true } },
  args: {
    children: 'Раздел',
    onBack: fn(),
  },
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' },
    icon: {
      control: 'select',
      options: [undefined, 'home', 'info', 'star'],
      table: { type: { summary: 'TIconName' } },
    },
    items: {
      control: false,
      table: { type: { summary: 'readonly TMenuItem[]' } },
    },
    onBack: {
      control: false,
      table: { type: { summary: '() => void' } },
    },
  },
} satisfies Meta<typeof SectionLabel>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <SectionLabel>Раздел</SectionLabel>,
}

const WithIcon: TStory = {
  args: { icon: 'home' },
}

const WithMenu: TStory = {
  args: {
    items: [
      { label: 'Просмотреть', icon: 'eye', onSelect: fn() },
      { label: 'Скачать', icon: 'download', onSelect: fn() },
    ],
  },
}

export { DocsPreview, WithIcon, WithMenu }
export default meta
