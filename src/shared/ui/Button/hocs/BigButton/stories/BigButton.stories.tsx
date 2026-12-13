import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { ICON_NAMES } from '@shared/ui/Icon/stories/ICON_NAMES'
import { BigButton } from '../core/BigButton'

const SIZES = ['small', 'big'] as const

const meta = {
  title: 'Shared/BigButton',
  component: BigButton,
  tags: ['autodocs'],
  args: {
    icon: 'star',
    color: 'default',
    type: 'button',
    isDisabled: false,
    isLoading: false,
    size: 'small',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Короткий текст вместо иконки.',
      table: { type: { summary: 'string' } },
    },
    icon: {
      control: 'select',
      options: ICON_NAMES,
      description: 'Иконка вместо текста.',
      table: { type: { summary: 'TIconName' } },
    },
    color: {
      control: 'radio',
      options: ['default', 'accent'],
      table: {
        type: { summary: 'default | accent' },
        defaultValue: { summary: 'default' },
      },
    },
    size: {
      control: 'radio',
      options: SIZES,
      table: {
        type: { summary: 'small | big' },
        defaultValue: { summary: 'small' },
      },
    },
    type: {
      control: 'radio',
      options: ['button', 'submit', 'reset'],
      table: {
        type: { summary: 'button | submit | reset' },
        defaultValue: { summary: 'button' },
      },
    },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    onClick: {
      control: false,
      table: { type: { summary: 'MouseEventHandler<HTMLButtonElement>' } },
    },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    isDisabled: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    isLoading: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
} satisfies Meta<typeof BigButton>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <BigButton icon="star" />,
}

const Default: TStory = { argTypes: { children: { control: false } } }

const Sizes: TStory = {
  argTypes: { size: { control: false }, children: { control: false } },
  render: (args) => (
    <Box alignItems="center" flexWrap="wrap" gap={12}>
      {SIZES.map((size) => (
        <BigButton {...args} key={size} size={size} />
      ))}
    </Box>
  ),
}

const Text: TStory = {
  args: { icon: undefined, children: '10' },
  argTypes: { icon: { control: false } },
}

const Accent: TStory = {
  args: { color: 'accent' },
  argTypes: { children: { control: false } },
}

const Disabled: TStory = { args: { isDisabled: true } }

const Loading: TStory = { args: { isLoading: true } }

export { DocsPreview, Default, Sizes, Text, Accent, Disabled, Loading }
export default meta
