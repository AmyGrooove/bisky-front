import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { Reveal } from '../core/Reveal'

const meta = {
  title: 'Shared/Reveal',
  component: Reveal,
  tags: ['autodocs'],
  args: {
    children: <Text>Содержимое раскрывающегося блока</Text>,
    isVisible: true,
  },
  argTypes: {
    children: {
      control: false,
      table: { type: { summary: 'ReactNode | null | false' } },
    },
    isVisible: {
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
  },
} satisfies Meta<typeof Reveal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Reveal>{meta.args.children}</Reveal>,
}

const VisibilityToggle: TStory = {
  args: { isVisible: false },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()
    const { isVisible = true } = args

    return (
      <Box alignItems="start" flexDirection="column" gap={8}>
        <Button onClick={() => updateArgs({ isVisible: !isVisible })}>
          {isVisible ? 'Скрыть содержимое' : 'Показать содержимое'}
        </Button>
        <Reveal {...args} />
      </Box>
    )
  },
}

const NullableChildren: TStory = {
  render: (args) => {
    const [isContentPresent, setIsContentPresent] = useState(false)

    return (
      <Box alignItems="start" flexDirection="column" gap={8}>
        <Button onClick={() => setIsContentPresent(!isContentPresent)}>
          {isContentPresent ? 'Убрать содержимое' : 'Добавить содержимое'}
        </Button>
        <Reveal {...args}>{isContentPresent ? args.children : null}</Reveal>
      </Box>
    )
  },
}

export { DocsPreview, VisibilityToggle, NullableChildren }
export default meta
