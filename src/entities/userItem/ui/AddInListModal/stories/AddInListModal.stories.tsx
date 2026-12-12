import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fn, spyOn, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import type { IWhoamiResponse } from '@entities/user/api/useGetWhoami'
import { DialogProvider } from '@providers/DialogProvider'
import { ToastProvider } from '@providers/ToastProvider'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'

import { AddInListModal } from '../core/AddInListModal'
import { useOpenAddInListModal } from '../hooks/useOpenAddInListModal'

const ITEM_ID = '000000000000000000000001'
const TRIGGER_LABEL = 'Открыть список статусов'
const ACCOUNT = {
  user: {
    userId: '000000000000000000000002',
    username: 'demo_user',
    displayName: 'Пользователь',
    avatarUrl: null,
    role: 'user',
    language: 'ru',
  },
  session: {
    sessionId: '000000000000000000000003',
    country: 'ru',
    expiresAt: '2099-01-01T00:00:00.000Z',
  },
} satisfies IWhoamiResponse

const meta = {
  title: 'Entities/UserItem/AddInListModal',
  component: AddInListModal,
  tags: ['autodocs'],
  args: {
    itemId: ITEM_ID,
    currentStatus: null,
    onStatusChange: fn(),
  },
  argTypes: {
    itemId: { control: false },
    currentStatus: {
      control: { type: 'select' },
      options: [
        null,
        'planned',
        'inProgress',
        'onHold',
        'completed',
        'dropped',
        'skipped',
        'blocked',
      ],
    },
    onStatusChange: { control: false },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 440 } },
  },
  beforeEach: ({ args, parameters }) => {
    let isSignedIn = parameters.isGuest !== true
    const apiUrl = new URL('/storybook-add-in-list', window.location.href).href
    const entryPath = `/item/${args.itemId}/user`
    const originalApiUrl = ENV.NEXT_PUBLIC_API_URL
    const fetch = globalThis.fetch.bind(globalThis)

    const mockFetch = spyOn(globalThis, 'fetch').mockImplementation(
      async (input, init) => {
        if (typeof input !== 'string' || !input.startsWith(`${apiUrl}/`)) {
          return await fetch(input, init)
        }

        const path = input.slice(apiUrl.length)
        const method = init?.method

        if (path === '/account/whoami' && method === 'GET') {
          return isSignedIn
            ? Response.json(ACCOUNT)
            : new Response(null, { status: 401 })
        }

        if (path === '/auth/login/code' && method === 'POST') {
          isSignedIn = true
          return new Response(null, { status: 204 })
        }

        if (
          (path === entryPath && (method === 'PATCH' || method === 'DELETE')) ||
          (path === `${entryPath}/attempts` && method === 'POST')
        ) {
          return new Response(null, { status: 204 })
        }

        return new Response(null, { status: 404 })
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
          <ToastProvider>
            <DialogProvider>
              <Story />
            </DialogProvider>
          </ToastProvider>
        </QueryClientProvider>
      )
    },
  ],
  render: (args) => {
    const openAddInListModal = useOpenAddInListModal()

    return (
      <Button onClick={() => openAddInListModal(args)}>
        <Text render={<span />}>{TRIGGER_LABEL}</Text>
      </Button>
    )
  },
} satisfies Meta<typeof AddInListModal>

type TStory = StoryObj<typeof meta>

const getDialog = async (canvasElement: HTMLElement) => {
  const preview = within(canvasElement.ownerDocument.body)
  const dialog = await preview.findByRole('dialog')

  return within(dialog)
}

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => meta.render({ itemId: ITEM_ID, currentStatus: null }),
}

const ItemOutsideLibrary = {
  parameters: {
    docs: {
      description: { story: 'У тайтла ещё нет статуса в личной библиотеке' },
    },
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const preview = within(canvasElement.ownerDocument.body)
    const popup = await preview.findByRole('dialog')
    const dialog = within(popup)
    const text = getEntitiesText('ru')

    for (const action of [
      'planned',
      'inProgress',
      'completed',
      'dropped',
    ] as const) {
      await expect(
        dialog.getByRole('button', {
          name: text.userItem.addInListModal.actions[action],
        }),
      ).toBeVisible()
    }

    await expect(
      dialog.queryByRole('button', {
        name: text.userItem.addInListModal.actions.remove,
      }),
    ).toBeNull()
    await expect(popup.contains(popup.ownerDocument.activeElement)).toBe(false)
  },
} satisfies TStory

const CompletedItem = {
  args: { currentStatus: 'completed' },
  parameters: {
    docs: {
      description: {
        story:
          'Просмотренный тайтл можно отметить как пересмотренный или удалить из библиотеки',
      },
    },
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getDialog(canvasElement)
    const text = getEntitiesText('ru')

    await expect(
      dialog.queryByRole('button', {
        name: text.userItem.addInListModal.actions.completed,
      }),
    ).toBeNull()
    await expect(
      dialog.getByRole('button', {
        name: text.userItem.addInListModal.actions.rewatched,
      }),
    ).toBeVisible()
    await expect(
      dialog.getByRole('button', {
        name: text.userItem.addInListModal.actions.remove,
      }),
    ).toBeVisible()
  },
} satisfies TStory

const SignInRequired = {
  parameters: {
    isGuest: true,
    docs: {
      description: { story: 'Гость сначала видит окно входа и регистрации' },
    },
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getDialog(canvasElement)
    const text = getEntitiesText('ru')

    await expect(
      dialog.getByPlaceholderText(text.noAuthorizeModal.fields.accessCode),
    ).toBeVisible()
  },
} satisfies TStory

export { DocsPreview, ItemOutsideLibrary, CompletedItem, SignInRequired }
export default meta
