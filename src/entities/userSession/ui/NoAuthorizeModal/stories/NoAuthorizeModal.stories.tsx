import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fn, spyOn, waitFor, within } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog, Dialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'
import { NoAuthorizeModal } from '../core/NoAuthorizeModal'
import { openNoAuthorizeModal } from '../functions/openNoAuthorizeModal'

const registration = {
  username: 'demo_user',
  accessCode: '0123456789abcdef0123456789abcdef',
}
const triggerLabel = 'Открыть диалог входа'

const meta = {
  title: 'Entities/UserSession/NoAuthorizeModal',
  component: NoAuthorizeModal,
  tags: ['autodocs'],
  args: {
    onSuccess: fn(),
  },
  argTypes: {
    onSuccess: {
      control: false,
      description: 'Вызывается после входа или продолжения после регистрации',
      table: {
        type: { summary: '() => void' },
      },
    },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 440 } },
  },
  beforeEach: () => {
    const apiUrl = new URL('/storybook-no-authorize', window.location.href).href
    const originalApiUrl = ENV.NEXT_PUBLIC_API_URL
    const fetch = globalThis.fetch.bind(globalThis)
    const mockFetch = spyOn(globalThis, 'fetch').mockImplementation(
      async (input, init) => {
        if (typeof input !== 'string' || !input.startsWith(`${apiUrl}/`)) {
          return await fetch(input, init)
        }

        if (input === `${apiUrl}/auth/register` && init?.method === 'POST') {
          return Response.json(registration, { status: 201 })
        }

        const path = input.slice(apiUrl.length)
        const isAuthRequest =
          (init?.method === 'POST' &&
            ['/auth/login/password', '/auth/login/code'].includes(path)) ||
          (path === '/auth/password/reset' &&
            (init?.method === 'POST' || init?.method === 'PATCH'))

        return new Response(null, { status: isAuthRequest ? 204 : 404 })
      },
    )

    Object.assign(ENV, { NEXT_PUBLIC_API_URL: apiUrl })

    return () => {
      closeDialog()
      mockFetch.mockRestore()
      Object.assign(ENV, { NEXT_PUBLIC_API_URL: originalApiUrl })
    }
  },
  decorators: [
    (Story) => {
      const [queryClient] = useState(() => new QueryClient())

      return (
        <QueryClientProvider client={queryClient}>
          <Story />
          <Dialog />
        </QueryClientProvider>
      )
    },
  ],
  render: (args) => {
    const handleOpen = () => {
      openNoAuthorizeModal(args)
    }

    return (
      <Button onClick={handleOpen}>
        <Text render={<span />}>{triggerLabel}</Text>
      </Button>
    )
  },
} satisfies Meta<typeof NoAuthorizeModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Button onClick={() => openNoAuthorizeModal()}>
      <Text render={<span />}>{triggerLabel}</Text>
    </Button>
  ),
}

const SignInRequired = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(await preview.findByRole('dialog'))
    const accessCodeInput = dialog.getByPlaceholderText(
      getEntitiesText('ru').noAuthorizeModal.fields.accessCode,
    )
    await waitFor(async () => {
      await expect(accessCodeInput).toHaveFocus()
    })
  },
} satisfies TStory

const Registered = {
  play: async (context) => {
    await SignInRequired.play(context)

    const { canvasElement, userEvent } = context
    const { actions } = getEntitiesText('ru').noAuthorizeModal
    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(preview.getByRole('dialog'))
    await userEvent.click(
      dialog.getByRole('button', { name: actions.register }),
    )

    await expect(
      await dialog.findByDisplayValue(registration.accessCode),
    ).toBeVisible()
  },
} satisfies TStory

export { DocsPreview, SignInRequired, Registered }
export default meta
