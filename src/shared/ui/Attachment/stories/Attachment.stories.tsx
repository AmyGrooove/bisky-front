import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { Attachment } from '../core/Attachment'
import { BROKEN_SRC } from './BROKEN_SRC'
import { PREVIEW_SRC } from './PREVIEW_SRC'
import { PREVIEW_STYLE } from './PREVIEW_STYLE'

const meta = {
  title: 'Shared/Attachment',
  component: Attachment,
  tags: ['autodocs'],
  args: {
    alt: 'Предпросмотр вложения',
    src: PREVIEW_SRC,
  },
  argTypes: {
    className: { control: 'text' },
    ref: {
      control: false,
      table: { type: { summary: 'Ref<HTMLSpanElement>' } },
    },
    alt: { control: 'text', table: { type: { summary: 'string' } } },
    fallbackIcon: {
      control: 'select',
      options: ['imageOff', 'image', 'alertCircle'],
      table: {
        type: { summary: 'TIconName' },
        defaultValue: { summary: 'imageOff' },
      },
    },
    src: { control: 'text', table: { type: { summary: 'string | null' } } },
  },
  render: (args) => (
    <Box style={PREVIEW_STYLE}>
      <Attachment {...args} />
    </Box>
  ),
} satisfies Meta<typeof Attachment>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Box style={PREVIEW_STYLE}>
      <Attachment src={PREVIEW_SRC} alt="Предпросмотр вложения" />
    </Box>
  ),
}

const Error: TStory = {
  args: { src: BROKEN_SRC },
}

const FallbackIcon: TStory = {
  args: {
    fallbackIcon: 'image',
    src: BROKEN_SRC,
  },
}

const NullSrc: TStory = {
  args: { src: null },
}

const BelowViewport: TStory = {
  render: (args) => (
    <Box flexDirection="column" gap={16}>
      <div style={{ minHeight: '150vh' }}>
        <Text>Прокрутите вниз к изображению</Text>
      </div>
      <Box style={PREVIEW_STYLE}>
        <Attachment {...args} />
      </Box>
    </Box>
  ),
}

const SourceChange: TStory = {
  render: (args) => {
    const [isBroken, setIsBroken] = useState(false)

    return (
      <Box flexDirection="column" gap={16}>
        <Button
          onClick={() => {
            setIsBroken((isCurrentlyBroken) => !isCurrentlyBroken)
          }}
        >
          {isBroken ? 'Загрузить изображение' : 'Показать ошибку'}
        </Button>
        <Box style={PREVIEW_STYLE}>
          <Attachment {...args} src={isBroken ? BROKEN_SRC : args.src} />
        </Box>
      </Box>
    )
  },
}

export {
  DocsPreview,
  Error,
  FallbackIcon,
  NullSrc,
  BelowViewport,
  SourceChange,
}
export default meta
