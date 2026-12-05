import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fn, spyOn, within } from 'storybook/test'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog, Dialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'

import { NoAuthorizeModal, openNoAuthorizeModal } from '../index'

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

const SignInRequired: TStory = {}

const Registered: TStory = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const { actions, title } = DICTIONARY.noAuthorizeModal
    await userEvent.click(canvas.getByRole('button', { name: triggerLabel }))

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(await preview.findByRole('dialog', { name: title }))
    await userEvent.click(
      dialog.getByRole('button', { name: actions.register }),
    )

    await expect(await dialog.findByText(registration.accessCode)).toBeVisible()
  },
}

export { DocsPreview, SignInRequired, Registered }
export default meta
