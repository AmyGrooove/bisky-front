import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Text } from '@shared/ui/Text'
import { Box } from '../core/Box'

const meta = {
  title: 'Shared/Box',
  component: Box,
  tags: ['autodocs'],
  args: {
    alignItems: 'normal',
    children: [1, 2, 3, 4, 5, 6].map((number) => (
      <Box
        key={number}
        alignItems="center"
        justifyContent="center"
        style={{
          backgroundColor: 'var(--color-specific-delta)',
          borderRadius: 'var(--border-radius-12)',
          flexShrink: 0,
          height: 48,
          width: 48,
        }}
      >
        {number}
      </Box>
    )),
    style: {
      border: '1px dashed var(--color-specific-delta)',
      padding: 12,
      maxWidth: 480,
      minHeight: 160,
    },
    flexDirection: 'row',
    flexWrap: 'nowrap',
    gap: 0,
    isFocusable: false,
    justifyContent: 'normal',
  },
  argTypes: {
    children: { control: false, table: { type: { summary: 'ReactNode' } } },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    render: {
      control: false,
      table: { type: { summary: 'useRender.ComponentProps<"div">["render"]' } },
    },
    style: { control: 'object', table: { type: { summary: 'CSSProperties' } } },
    alignItems: {
      control: 'select',
      options: ['normal', 'start', 'center', 'end', 'stretch', 'baseline'],
      table: {
        type: { summary: 'TBoxAlign' },
        defaultValue: { summary: 'normal' },
      },
    },
    flexDirection: {
      control: 'radio',
      options: ['row', 'rowReverse', 'column', 'columnReverse'],
      table: {
        type: { summary: 'TBoxDirection' },
        defaultValue: { summary: 'row' },
      },
    },
    flexWrap: {
      control: 'radio',
      options: ['nowrap', 'wrap', 'wrapReverse'],
      table: {
        type: { summary: 'TBoxWrap' },
        defaultValue: { summary: 'nowrap' },
      },
    },
    gap: {
      control: 'select',
      options: [0, 4, 8, 12, 16, 20, 24, 32, 40, 64],
      table: {
        type: { summary: 'TBoxGap' },
        defaultValue: { summary: '0' },
      },
    },
    justifyContent: {
      control: 'select',
      options: [
        'normal',
        'start',
        'center',
        'end',
        'spaceBetween',
        'spaceAround',
        'spaceEvenly',
      ],
      table: {
        type: { summary: 'TBoxJustify' },
        defaultValue: { summary: 'normal' },
      },
    },
    isFocusable: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
} satisfies Meta<typeof Box>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Box gap={8}>
      <Text>Первый элемент</Text>
      <Text>Второй элемент</Text>
    </Box>
  ),
}

const AlignItems: TStory = {
  args: {
    alignItems: 'center',
    gap: 12,
  },
}

const FlexDirection: TStory = {
  args: {
    flexDirection: 'column',
    gap: 12,
  },
}

const FlexWrap: TStory = {
  args: {
    flexWrap: 'wrap',
    style: { ...meta.args.style, maxWidth: 240 },
    gap: 12,
  },
}

const Gap: TStory = {
  args: { gap: 12 },
}

const JustifyContent: TStory = {
  args: {
    justifyContent: 'spaceBetween',
    gap: 12,
  },
}

const IsFocusable: TStory = {
  args: {
    isFocusable: true,
    gap: 12,
  },
}

export {
  DocsPreview,
  AlignItems,
  FlexDirection,
  FlexWrap,
  Gap,
  JustifyContent,
  IsFocusable,
}
export default meta
