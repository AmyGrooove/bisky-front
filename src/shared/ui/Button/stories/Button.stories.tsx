import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Icon } from '@shared/ui/Icon'
import { Button } from '../core/Button'
import { SIZES } from './SIZES'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Shared/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Кнопка',
    type: 'button',
    isDisabled: false,
    isLoading: false,
    size: 'medium',
    variant: 'primary',
  },
  argTypes: {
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
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    variant: {
      control: 'radio',
      options: VARIANTS,
      table: {
        type: { summary: 'TButtonVariant' },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: 'radio',
      options: SIZES,
      table: {
        type: { summary: 'TButtonSize' },
        defaultValue: { summary: 'medium' },
      },
    },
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
} satisfies Meta<typeof Button>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Button>Кнопка</Button>,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12}>
      {SIZES.map((size) => (
        <Button {...args} key={size} size={size} />
      ))}
    </Box>
  ),
}

const Variants: TStory = {
  render: (args) => (
    <Box flexWrap="wrap" gap={12}>
      {VARIANTS.map((variant) => (
        <Button {...args} key={variant} variant={variant} />
      ))}
    </Box>
  ),
}

const Disabled: TStory = {
  args: { isDisabled: true },
}

const Loading: TStory = {
  args: { isLoading: true },
}

const WithIcons: TStory = {
  render: (args) => (
    <Box flexWrap="wrap" gap={12}>
      <Button {...args}>
        <Icon name="plus" />
        {args.children}
      </Button>
      <Button {...args}>
        {args.children}
        <Icon name="download" />
      </Button>
    </Box>
  ),
}

const IconOnly: TStory = {
  args: { children: <Icon name="search" /> },
  argTypes: { children: { control: false } },
}

export { DocsPreview, Sizes, Variants, Disabled, Loading, WithIcons, IconOnly }
export default meta
