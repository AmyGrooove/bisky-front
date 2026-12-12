import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fn, spyOn, waitFor, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { DialogProvider } from '@providers/DialogProvider'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog } from '@shared/ui/Dialog'
import { NoAuthorizeModal } from '../core/NoAuthorizeModal'
import { openNoAuthorizeModal } from '../functions/openNoAuthorizeModal'
import { DEMO_REGISTRATION } from './DEMO_REGISTRATION'
import { TRIGGER_LABEL } from './TRIGGER_LABEL'

const text = getEntitiesText('ru')

const meta = {
  title: 'Entities/UserSession/NoAuthorizeModal',
  component: NoAuthorizeModal,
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
  beforeEach: () => {
    const apiUrl = new URL('/storybook-no-authorize', window.location.href).href
    const originalApiUrl = ENV.NEXT_PUBLIC_API_URL
    const fetch = globalThis.fetch.bind(globalThis)
    const mockFetch = spyOn(globalThis, 'fetch').mockImplementation(
      async (input, init) => {
        if (typeof input !== 'string' || !input.startsWith(`${apiUrl}/`)) {
          return await fetch(input, init)
        }

        const path = input.slice(apiUrl.length)
        const method = init?.method

        if (path === '/auth/register' && method === 'POST') {
          return Response.json(DEMO_REGISTRATION, { status: 201 })
        }

        const isAuthRequest =
          (method === 'POST' &&
            ['/auth/login/password', '/auth/login/code'].includes(path)) ||
          (path === '/auth/password/reset' &&
            (method === 'POST' || method === 'PATCH'))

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
          <DialogProvider>
            <Story />
          </DialogProvider>
        </QueryClientProvider>
      )
    },
  ],
  render: (args) => (
    <Button onClick={() => openNoAuthorizeModal(args)}>{TRIGGER_LABEL}</Button>
  ),
} satisfies Meta<typeof NoAuthorizeModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => meta.render(meta.args),
}

const SignInRequired = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(await preview.findByRole('dialog'))
    const accessCodeInput = dialog.getByPlaceholderText(
      text.noAuthorizeModal.fields.accessCode,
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
    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(preview.getByRole('dialog'))
    await userEvent.click(
      dialog.getByRole('button', {
        name: text.noAuthorizeModal.actions.register,
      }),
    )

    await expect(
      await dialog.findByDisplayValue(DEMO_REGISTRATION.accessCode),
    ).toBeVisible()
  },
} satisfies TStory

export { DocsPreview, SignInRequired, Registered }
export default meta
