import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { Box } from '@shared/ui/Box'
import { CheckboxGroup } from '@shared/ui/CheckboxGroup'
import { Text } from '@shared/ui/Text'
import { Collapsible } from '../core/Collapsible'

const CONTENT_OPTIONS = [
  {
    label: 'Показать скрываемый контент',
    value: 'content',
  },
]

const meta = {
  title: 'Shared/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  args: {
    isOpen: false,
    children: null,
  },
  argTypes: {
    className: { control: 'text' },
    children: {
      control: false,
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    isOpen: {
      control: { type: 'boolean' },
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen)

    return (
      <Box flexDirection="column" gap={8}>
        <CheckboxGroup
          onChange={(nextValue) => {
            setIsOpen(nextValue.includes('content'))
          }}
          options={CONTENT_OPTIONS}
          value={isOpen ? ['content'] : []}
        />
        <Text>Контент перед раскрывающейся областью</Text>
        <Collapsible {...args} isOpen={isOpen}>
          <Box flexDirection="column" gap={8}>
            <Text>Скрываемый контент</Text>
            <Text>Панель раскрывается до высоты своего содержимого.</Text>
          </Box>
        </Collapsible>
        <Text>Контент после раскрывающейся области</Text>
      </Box>
    )
  },
} satisfies Meta<typeof Collapsible>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [isOpen, setIsOpen] = useState(false)

    return (
      <Box flexDirection="column" gap={8}>
        <CheckboxGroup
          onChange={(value) => setIsOpen(value.includes('content'))}
          options={CONTENT_OPTIONS}
          value={isOpen ? ['content'] : []}
        />
        <Collapsible isOpen={isOpen}>
          <Text>Скрываемый контент</Text>
        </Collapsible>
      </Box>
    )
  },
}

const InitiallyOpen: TStory = {
  args: { isOpen: true },
}

const WithUnmountedContent: TStory = {
  args: { isOpen: true },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(args.isOpen)

    return (
      <Box flexDirection="column" gap={12}>
        <CheckboxGroup
          label="Управление панелью"
          onChange={(values) => {
            setIsOpen(values.includes('content'))
          }}
          options={[{ label: 'Показать содержимое', value: 'content' }]}
          value={isOpen ? ['content'] : []}
        />
        <Text>
          Измените текст, закройте панель и откройте снова. После завершения
          закрытия поле возвращается к исходному значению. Быстрые повторные
          переключения не должны оставлять панель скрытой.
        </Text>
        <Collapsible {...args} isOpen={isOpen}>
          <input defaultValue="Исходный текст" />
        </Collapsible>
      </Box>
    )
  },
}

export { DocsPreview, InitiallyOpen, WithUnmountedContent }
export default meta
