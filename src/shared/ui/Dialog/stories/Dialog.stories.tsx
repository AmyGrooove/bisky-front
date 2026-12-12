import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { Dialog } from '../core/Dialog'
import { closeDialog, setDialog } from '../stores/dialogStore'

const meta = {
  title: 'Shared/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } },
  beforeEach: () => closeDialog,
  decorators: [
    (Story) => (
      <>
        <Story />
        <Dialog />
      </>
    ),
  ],
} satisfies Meta<typeof Dialog>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const handleOpenDialog = () => {
      setDialog({ title: 'Диалог', content: <Text>Содержимое диалога</Text> })
    }

    return <Button onClick={handleOpenDialog}>Открыть диалог</Button>
  },
}

const ShortContent: TStory = {
  render: () => {
    const handleOpenDialog = () => {
      setDialog({
        content: <Text>Теперь коллекция доступна всем по ссылке</Text>,
        title: 'Коллекция опубликована',
      })
    }

    return <Button onClick={handleOpenDialog}>Открыть диалог</Button>
  },
}

const ScrollableContent: TStory = {
  render: () => {
    const handleOpenDialog = () => {
      setDialog({
        content: Array.from({ length: 60 }, (_, index) => (
          <Text key={index}>Строка содержимого №{index + 1}</Text>
        )),
        title: 'Прокручиваемое содержимое',
      })
    }

    return <Button onClick={handleOpenDialog}>Открыть длинный диалог</Button>
  },
}

export { DocsPreview, ShortContent, ScrollableContent }
export default meta
