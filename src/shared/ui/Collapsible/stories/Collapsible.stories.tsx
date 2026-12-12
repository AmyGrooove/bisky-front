import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { Box } from '@shared/ui/Box'
import { SingleCheckbox } from '@shared/ui/CheckboxGroup'
import { Text } from '@shared/ui/Text'
import { Collapsible } from '../core/Collapsible'

const meta = {
  title: 'Shared/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
  args: {
    children: <Text>Содержимое панели</Text>,
    isOpen: false,
  },
  argTypes: {
    className: { control: 'text' },
    children: { control: false, table: { type: { summary: 'ReactNode' } } },
    isOpen: { control: 'boolean', table: { type: { summary: 'boolean' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    return (
      <Box flexDirection="column" gap={8}>
        <SingleCheckbox
          isChecked={args.isOpen}
          label="Показать содержимое"
          onChange={(isOpen) => updateArgs({ isOpen })}
        />
        <Collapsible {...args} />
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
        <SingleCheckbox
          isChecked={isOpen}
          label="Показать содержимое"
          onChange={setIsOpen}
        />
        <Collapsible isOpen={isOpen}>{meta.args.children}</Collapsible>
      </Box>
    )
  },
}

const InitiallyOpen: TStory = {
  args: { isOpen: true },
}

const WithUnmountedContent: TStory = {
  args: {
    children: (
      <Box flexDirection="column" gap={8}>
        <Text>
          Измените текст и закройте панель. При повторном открытии поле
          сбросится
        </Text>
        <input defaultValue="Исходный текст" />
      </Box>
    ),
    isOpen: true,
  },
}

export { DocsPreview, InitiallyOpen, WithUnmountedContent }
export default meta
