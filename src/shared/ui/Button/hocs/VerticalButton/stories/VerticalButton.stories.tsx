import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Box } from '@shared/ui/Box'
import { ICON_NAMES } from '@shared/ui/Icon/stories/ICON_NAMES'
import { VerticalButton } from '../core/VerticalButton'

const SIZES = ['small', 'big'] as const

const meta = {
  title: 'Shared/VerticalButton',
  component: VerticalButton,
  tags: ['autodocs'],
  args: {
    children: 'Оценить',
    icon: 'star',
    type: 'button',
    isDisabled: false,
    isLoading: false,
    size: 'small',
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Подпись под иконкой.',
      table: { type: { summary: 'string' } },
    },
    icon: {
      control: 'select',
      options: ICON_NAMES,
      description: 'Иконка над подписью.',
      table: { type: { summary: 'TIconName' } },
    },
    iconText: {
      control: 'text',
      description: 'Текст справа от иконки.',
      table: { type: { summary: 'string' } },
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
} satisfies Meta<typeof VerticalButton>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <VerticalButton icon="star">Оценить</VerticalButton>,
}

const Default: TStory = {}

const Sizes: TStory = {
  argTypes: { size: { control: false } },
  render: (args) => (
    <Box alignItems="center" flexWrap="wrap" gap={12}>
      {SIZES.map((size) => (
        <VerticalButton {...args} key={size} size={size} />
      ))}
    </Box>
  ),
}

const WithIconText: TStory = { args: { iconText: '9.5' } }

const Disabled: TStory = { args: { isDisabled: true } }

const Loading: TStory = { args: { isLoading: true } }

export { DocsPreview, Default, Sizes, WithIconText, Disabled, Loading }
export default meta
