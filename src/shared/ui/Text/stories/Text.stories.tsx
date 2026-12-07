import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'
import { Box } from '@shared/ui/Box'
import { Text } from '../core/Text'

const meta = {
  title: 'Shared/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    children: 'The quick brown fox jumps over the lazy dog.',
    fontSize: 16,
    weight: 400,
  },
  argTypes: {
    children: {
      control: { type: 'text' },
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    className: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    fontSize: {
      control: { type: 'radio' },
      options: [12, 16, 20, 24, 28, 32, 40],
      table: {
        type: { summary: 'TTextFontSize' },
        defaultValue: { summary: '16' },
      },
    },
    maxLines: {
      control: { type: 'number', min: 1 },
      table: {
        type: { summary: 'number' },
      },
    },
    ref: {
      control: false,
      table: {
        type: { summary: 'Ref<HTMLElement>' },
      },
    },
    render: {
      control: false,
      table: {
        type: { summary: 'useRender.ComponentProps<"div">["render"]' },
      },
    },
    tags: {
      control: false,
      description: 'Сопоставляет теги в строке со ссылками и кнопками',
      table: {
        type: { summary: 'Record<string, TTextTag>' },
      },
    },
    weight: {
      control: { type: 'radio' },
      options: [400, 700],
      table: {
        type: { summary: 'TTextWeight' },
        defaultValue: { summary: '400' },
      },
    },
  },
} satisfies Meta<typeof Text>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Text>Съешь ещё этих мягких французских булок, да выпей чаю.</Text>
  ),
}

const TaggedContent: TStory = {
  args: {
    children:
      'Откройте <docs>документацию Storybook</docs> или <help>попросите помощи</help>',
    tags: {
      docs: {
        href: 'https://storybook.js.org/docs/',
        target: '_blank',
        rel: 'noreferrer',
      },
      help: { onClick: fn().mockName('Запрос помощи') },
    },
  },
  globals: { colorTheme: 'bisky' },
}

const ClampedContent: TStory = {
  args: {
    children:
      'The quick brown fox jumps over the lazy dog. The dog lifts its head and watches the fox disappear into the trees. A moment later, the garden is quiet again.',
    maxLines: 2,
  },
  render: (args) => {
    return (
      <Box style={{ maxWidth: 320 }}>
        <Text {...args} render={<p />} />
      </Box>
    )
  },
}

const FontSizes: TStory = {
  render: (args) => {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text fontSize={12} weight={args.weight}>
          {args.children}
        </Text>
        <Text weight={args.weight}>{args.children}</Text>
        <Text fontSize={20} weight={args.weight}>
          {args.children}
        </Text>
        <Text fontSize={24} weight={args.weight}>
          {args.children}
        </Text>
        <Text fontSize={28} weight={args.weight}>
          {args.children}
        </Text>
        <Text fontSize={32} weight={args.weight}>
          {args.children}
        </Text>
        <Text fontSize={40} weight={args.weight}>
          {args.children}
        </Text>
      </Box>
    )
  },
}

const Weights: TStory = {
  render: (args) => {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text fontSize={args.fontSize} weight={400}>
          {args.children}
        </Text>
        <Text fontSize={args.fontSize} weight={700}>
          {args.children}
        </Text>
      </Box>
    )
  },
}

export { DocsPreview, TaggedContent, ClampedContent, FontSizes, Weights }
export default meta
