import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fn, spyOn, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { DialogProvider } from '@providers/DialogProvider'
import { ToastProvider } from '@providers/ToastProvider'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog } from '@shared/ui/Dialog'

import { AddInListModal } from '../core/AddInListModal'
import { useOpenAddInListModal } from '../hooks/useOpenAddInListModal'
import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'
import { ACCOUNT } from './ACCOUNT'
import { TRIGGER_LABEL } from './TRIGGER_LABEL'

const text = getEntitiesText('ru')

const meta = {
  title: 'Entities/UserItem/AddInListModal',
  component: AddInListModal,
  tags: ['autodocs'],
  args: {
    itemId: '000000000000000000000001',
    currentStatus: null,
    onStatusChange: fn(),
  },
  argTypes: {
    itemId: { control: false, description: 'Идентификатор тайтла' },
    currentStatus: {
      control: 'select',
      description:
        'Статус тайтла в библиотеке. null означает, что тайтл ещё не добавлен',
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
    onStatusChange: {
      control: false,
      description: 'Вызывается после сохранения или удаления статуса',
    },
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
      <Button onClick={() => openAddInListModal(args)}>{TRIGGER_LABEL}</Button>
    )
  },
} satisfies Meta<typeof AddInListModal>

type TStory = StoryObj<typeof meta>

type TPlayContext = Parameters<NonNullable<TStory['play']>>[0]

const openDialog = async (context: TPlayContext) => {
  const { canvas, canvasElement, userEvent } = context

  await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

  const preview = within(canvasElement.ownerDocument.body)
  const popup = await preview.findByRole('dialog')

  return { popup, dialog: within(popup) }
}

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => meta.render(meta.args),
}

const ItemOutsideLibrary = {
  parameters: {
    docs: {
      description: { story: 'У тайтла ещё нет статуса в личной библиотеке' },
    },
  },
  play: async (context) => {
    const { dialog, popup } = await openDialog(context)

    for (const action of LIBRARY_STATUSES) {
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
  play: async (context) => {
    const { dialog } = await openDialog(context)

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
  play: async (context) => {
    const { dialog } = await openDialog(context)

    await expect(
      dialog.getByPlaceholderText(text.noAuthorizeModal.fields.accessCode),
    ).toBeVisible()
  },
} satisfies TStory

export { DocsPreview, ItemOutsideLibrary, CompletedItem, SignInRequired }
export default meta
