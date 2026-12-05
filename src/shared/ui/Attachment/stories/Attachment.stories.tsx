import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { Attachment } from '../core/Attachment'

const PREVIEW_SRC =
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'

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
    ref: { control: false },
    alt: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
    fallbackIcon: {
      control: { type: 'select' },
      options: ['imageOff', 'image', 'alertCircle'],
      table: {
        type: { summary: 'TIconName' },
        defaultValue: { summary: 'imageOff' },
      },
    },
    src: {
      control: { type: 'text' },
      table: {
        type: { summary: 'string' },
      },
    },
  },
  render: (args) => {
    return (
      <Box style={{ display: 'grid', height: 160, width: 240 }}>
        <Attachment {...args} />
      </Box>
    )
  },
} satisfies Meta<typeof Attachment>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Box style={{ display: 'grid', height: 160, width: 240 }}>
      <Attachment src={PREVIEW_SRC} alt="Предпросмотр вложения" />
    </Box>
  ),
}

const Error: TStory = {
  args: {
    src: 'data:image/png;base64,broken',
  },
}

const FallbackIcon: TStory = {
  args: {
    fallbackIcon: 'image',
    src: 'data:image/png;base64,broken',
  },
}

const NullSrc: TStory = {
  args: {
    src: null,
  },
}

const BelowViewport: TStory = {
  render: (args) => {
    return (
      <Box flexDirection="column" gap={16}>
        <Text>Прокрутите вниз к изображению.</Text>
        <Box style={{ minHeight: '200vh' }}>
          <Text>Изображение находится ниже первого экрана.</Text>
        </Box>
        <Box style={{ display: 'grid', height: 160, width: 240 }}>
          <Attachment {...args} />
        </Box>
      </Box>
    )
  },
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
        <Box style={{ display: 'grid', height: 160, width: 240 }}>
          <Attachment
            {...args}
            src={isBroken ? 'data:image/png;base64,broken' : args.src}
          />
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
