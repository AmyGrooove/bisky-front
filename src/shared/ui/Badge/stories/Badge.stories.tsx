import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { Icon } from '@shared/ui/Icon'
import { Badge } from '../core/Badge'
import { SIZES } from './SIZES'
import { VARIANTS } from './VARIANTS'

const meta = {
  title: 'Shared/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Метка',
    size: 'medium',
    variant: 'primary',
  },
  argTypes: {
    className: { control: 'text', table: { type: { summary: 'string' } } },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    render: {
      control: false,
      table: {
        type: { summary: 'useRender.ComponentProps<"span">["render"]' },
      },
    },
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    variant: {
      control: 'radio',
      options: VARIANTS,
      table: {
        type: { summary: 'TBadgeVariant' },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: 'radio',
      options: SIZES,
      table: {
        type: { summary: 'TBadgeSize' },
        defaultValue: { summary: 'medium' },
      },
    },
  },
} satisfies Meta<typeof Badge>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Badge>Метка</Badge>,
}

const Sizes: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12}>
      {SIZES.map((size) => (
        <Badge {...args} key={size} size={size} />
      ))}
    </Box>
  ),
}

const Variants: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12}>
      {VARIANTS.map((variant) => (
        <Badge {...args} key={variant} variant={variant} />
      ))}
    </Box>
  ),
}

const WithIcons: TStory = {
  render: (args) => (
    <Box alignItems="center" gap={12}>
      <Badge {...args}>
        <Icon name="plus" />
        {args.children}
      </Badge>
      <Badge {...args}>
        {args.children}
        <Icon name="download" />
      </Badge>
    </Box>
  ),
}

const IconOnly: TStory = {
  args: { children: <Icon name="search" /> },
  argTypes: { children: { control: false } },
}

export { DocsPreview, Sizes, Variants, WithIcons, IconOnly }
export default meta
