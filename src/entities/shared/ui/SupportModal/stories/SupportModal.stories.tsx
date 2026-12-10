import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { within } from 'storybook/test'

import { SUPPORT_EMAIL } from '@entities/shared/static/SUPPORT_EMAIL'
import { Button } from '@shared/ui/Button'
import { closeDialog, Dialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'
import { SupportModal } from '../core/SupportModal'
import { openSupportModal } from '../functions/openSupportModal'

const TRIGGER_LABEL = 'Открыть поддержку'

const meta = {
  title: 'Entities/Shared/SupportModal',
  component: SupportModal,
  tags: ['autodocs'],
  parameters: {
    docs: { story: { inline: false, iframeHeight: 440 } },
  },
  beforeEach: () => closeDialog,
  decorators: [
    (Story) => (
      <>
        <Story />
        <Dialog />
      </>
    ),
  ],
  render: () => (
    <Button onClick={openSupportModal}>
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
  ),
} satisfies Meta<typeof SupportModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => meta.render(),
}

const Opened = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(await preview.findByRole('dialog'))
    await dialog.findByRole('link', { name: SUPPORT_EMAIL })
  },
} satisfies TStory

export { DocsPreview, Opened }
export default meta
