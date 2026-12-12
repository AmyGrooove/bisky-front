import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { within } from 'storybook/test'

import { SUPPORT_EMAIL } from '@entities/shared/static/SUPPORT_EMAIL'
import { DialogProvider } from '@providers/DialogProvider'
import { Button } from '@shared/ui/Button'
import { closeDialog } from '@shared/ui/Dialog'
import { SupportModal } from '../core/SupportModal'
import { openSupportModal } from '../functions/openSupportModal'
import { TRIGGER_LABEL } from './TRIGGER_LABEL'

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
      <DialogProvider>
        <Story />
      </DialogProvider>
    ),
  ],
  render: () => <Button onClick={openSupportModal}>{TRIGGER_LABEL}</Button>,
} satisfies Meta<typeof SupportModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: meta.render,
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
