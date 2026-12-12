import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { fn } from 'storybook/test'
import { Box } from '@shared/ui/Box'
import { Text } from '../core/Text'
import { FONT_SIZES } from './FONT_SIZES'
import { WEIGHTS } from './WEIGHTS'

const meta = {
  title: 'Shared/Text',
  component: Text,
  tags: ['autodocs'],
  args: {
    children: 'Съешь ещё этих мягких французских булок, да выпей чаю',
    fontSize: 16,
    weight: 400,
  },
  argTypes: {
    children: { control: 'text', table: { type: { summary: 'ReactNode' } } },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    fontSize: {
      control: 'radio',
      options: FONT_SIZES,
      table: {
        type: { summary: 'TTextFontSize' },
        defaultValue: { summary: '16' },
      },
    },
    maxLines: {
      control: { type: 'number', min: 1 },
      table: { type: { summary: 'number' } },
    },
    ref: { control: false, table: { type: { summary: 'Ref<HTMLElement>' } } },
    render: {
      control: false,
      table: { type: { summary: 'useRender.ComponentProps<"div">["render"]' } },
    },
    tags: {
      control: false,
      table: { type: { summary: 'Record<string, TTextTag>' } },
    },
    weight: {
      control: 'radio',
      options: WEIGHTS,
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
    <Text>Съешь ещё этих мягких французских булок, да выпей чаю</Text>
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
      'В коллекции собраны фильмы и сериалы для долгих зимних вечеров. Добавляйте понравившиеся истории в список, чтобы вернуться к ним позже',
    maxLines: 2,
  },
  render: (args) => (
    <Box style={{ maxWidth: 320 }}>
      <Text {...args} render={<p />} />
    </Box>
  ),
}

const FontSizes: TStory = {
  render: (args) => (
    <Box alignItems="start" flexDirection="column" gap={12}>
      {FONT_SIZES.map((fontSize) => (
        <Text {...args} key={fontSize} fontSize={fontSize} />
      ))}
    </Box>
  ),
}

const Weights: TStory = {
  render: (args) => (
    <Box alignItems="start" flexDirection="column" gap={12}>
      {WEIGHTS.map((weight) => (
        <Text {...args} key={weight} weight={weight} />
      ))}
    </Box>
  ),
}

export { DocsPreview, TaggedContent, ClampedContent, FontSizes, Weights }
export default meta
