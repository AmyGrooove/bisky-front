import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fn, within } from 'storybook/test'

import { Button } from '@shared/ui/Button'
import { closeDialog, Dialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'
import { AuthModal } from '../core/AuthModal'
import { openAuthModal } from '../functions/openAuthModal'

const TRIGGER_LABEL = 'Открыть диалог входа'

const meta = {
  title: 'Entities/UserSession/AuthModal',
  component: AuthModal,
  tags: ['autodocs'],
  args: {
    onSuccess: fn(),
  },
  argTypes: {
    onSuccess: {
      control: false,
      description: 'Вызывается после успешного входа',
      table: {
        type: { summary: '() => void' },
      },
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

        client.defaultMutationOptions = (options) => {
          return {
            ...resolveMutationOptions(options),
            mutationFn: () => Promise.resolve(),
          }
        }

        return client
      })

      return (
        <QueryClientProvider client={queryClient}>
          <Story />
          <Dialog />
        </QueryClientProvider>
      )
    },
  ],
  render: (args) => (
    <Button onClick={() => openAuthModal(args)}>
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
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
  render: () => (
    <Button onClick={() => openAuthModal()}>
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
  ),
}

const Start = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getAuthDialog(canvasElement)
    await dialog.findByPlaceholderText('Имя пользователя')
  },
} satisfies TStory

const Password = {
  play: async (context) => {
    await Start.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.type(
      dialog.getByPlaceholderText('Имя пользователя'),
      'demo_user',
    )
    await userEvent.click(
      dialog.getByRole('button', { name: 'Войти с паролем' }),
    )
    await dialog.findByPlaceholderText('Пароль')
  },
} satisfies TStory

const Email = {
  play: async (context) => {
    await Password.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.click(
      dialog.getByRole('button', { name: 'Забыли пароль?' }),
    )
    await dialog.findByPlaceholderText('Почта')
  },
} satisfies TStory

const ResetCode = {
  play: async (context) => {
    await Email.play(context)

    const { canvasElement, userEvent } = context
    const dialog = await getAuthDialog(canvasElement)
    await userEvent.type(
      dialog.getByPlaceholderText('Почта'),
      'demo@example.com',
    )
    await userEvent.click(dialog.getByRole('button', { name: 'Отправить код' }))
    await dialog.findByRole('button', { name: 'Проверить' })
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
    await userEvent.click(dialog.getByRole('button', { name: 'Проверить' }))
    await dialog.findByPlaceholderText('Новый пароль')
  },
} satisfies TStory

export { DocsPreview, Start, Password, Email, ResetCode, NewPassword }
export default meta
