import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { fn, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { DialogProvider } from '@providers/DialogProvider'
import { Button } from '@shared/ui/Button'
import { closeDialog } from '@shared/ui/Dialog'
import { AuthModal } from '../core/AuthModal'
import { openAuthModal } from '../functions/openAuthModal'
import { TRIGGER_LABEL } from './TRIGGER_LABEL'

const text = getEntitiesText('ru')

const meta = {
  title: 'Entities/UserSession/AuthModal',
  component: AuthModal,
  tags: ['autodocs'],
  args: { onSuccess: fn() },
  argTypes: {
    onSuccess: {
      control: false,
      description: 'Вызывается после успешного входа',
    },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 440 } },
  },
  beforeEach: () => closeDialog,
  decorators: [
    (Story) => {
      const [queryClient] = useState(() => {
        const client = new QueryClient()
        const resolveMutationOptions =
          client.defaultMutationOptions.bind(client)

        client.defaultMutationOptions = (options) => ({
          ...resolveMutationOptions(options),
          mutationFn: () => Promise.resolve(),
        })

        return client
      })

      return (
        <QueryClientProvider client={queryClient}>
          <DialogProvider>
            <Story />
          </DialogProvider>
        </QueryClientProvider>
      )
    },
  ],
  render: (args) => (
    <Button onClick={() => openAuthModal(args)}>{TRIGGER_LABEL}</Button>
  ),
} satisfies Meta<typeof AuthModal>

type TStory = StoryObj<typeof meta>

const getAuthDialog = async (canvasElement: HTMLElement) => {
  const preview = within(canvasElement.ownerDocument.body)
  const dialog = await preview.findByRole('dialog')

  return within(dialog)
}

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => meta.render(meta.args),
}

const Start = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getAuthDialog(canvasElement)
    await dialog.findByPlaceholderText(text.authModal.fields.username)
  },
} satisfies TStory

const Password = {
  play: async (context) => {
    await Start.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.type(
      dialog.getByPlaceholderText(text.authModal.fields.username),
      'demo_user',
    )
    await userEvent.click(
      dialog.getByRole('button', {
        name: text.authModal.actions.signInWithPassword,
      }),
    )
    await dialog.findByPlaceholderText(text.authModal.fields.password)
  },
} satisfies TStory

const Email = {
  play: async (context) => {
    await Password.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.click(
      dialog.getByRole('button', {
        name: text.authModal.actions.signInWithEmail,
      }),
    )
    await dialog.findByPlaceholderText(text.authModal.fields.email)
  },
} satisfies TStory

const ResetCode = {
  play: async (context) => {
    await Email.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.type(
      dialog.getByPlaceholderText(text.authModal.fields.email),
      'demo@example.com',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: text.authModal.actions.continue }),
    )
    await dialog.findByRole('button', {
      name: text.authModal.actions.verifyCode,
    })
  },
} satisfies TStory

const NewPassword = {
  play: async (context) => {
    await ResetCode.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    const [firstCodeInput] = dialog.getAllByRole('textbox')
    await userEvent.click(firstCodeInput)
    await userEvent.paste('123456')
    await userEvent.click(
      dialog.getByRole('button', { name: text.authModal.actions.verifyCode }),
    )
    await dialog.findByPlaceholderText(text.authModal.fields.newPassword)
  },
} satisfies TStory

export { DocsPreview, Start, Password, Email, ResetCode, NewPassword }
export default meta
