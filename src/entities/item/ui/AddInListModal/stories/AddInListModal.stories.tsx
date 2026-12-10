import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { expect, fireEvent, fn, spyOn, waitFor, within } from 'storybook/test'

import type { IItemResponse } from '@entities/item/api/useGetItem'
import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isObject } from '@shared/functions/checks/isObject'
import { ENV } from '@shared/static/ENV'
import { Button } from '@shared/ui/Button'
import { closeDialog, Dialog } from '@shared/ui/Dialog'
import { Text } from '@shared/ui/Text'

import { AddInListModal } from '../core/AddInListModal'
import { openAddInListModal } from '../functions/openAddInListModal'
import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'

const DEMO_ITEM = { itemId: '000000000000000000000001' }
const DEMO_VIEWER = {
  userItemId: '000000000000000000000002',
  status: 'completed',
  rating: null,
  isFavorite: false,
  note: null,
  attempts: [],
} satisfies NonNullable<IItemResponse['viewer']>
const TRIGGER_LABEL = 'Открыть список статусов'
const DEMO_ACCESS_CODE = '0123456789abcdef0123456789abcdef'

const setupItemApi = (initialViewer: IItemResponse['viewer']) => {
  let viewer = initialViewer
  const apiUrl = new URL('/storybook-add-in-list', window.location.href).href
  const itemUrl = `${apiUrl}/item/${DEMO_ITEM.itemId}`
  const originalApiUrl = ENV.NEXT_PUBLIC_API_URL
  const fetch = globalThis.fetch.bind(globalThis)
  const mockFetch = spyOn(globalThis, 'fetch').mockImplementation(
    async (input, init) => {
      if (typeof input !== 'string' || !input.startsWith(`${apiUrl}/`)) {
        return await fetch(input, init)
      }

      if (input === itemUrl && init?.method === 'GET') {
        return Response.json({ viewer })
      }

      if (input === `${apiUrl}/auth/login/code` && init?.method === 'POST') {
        viewer = null
        return new Response(null, { status: 204 })
      }

      if (input === `${itemUrl}/user/attempts` && init?.method === 'POST') {
        return new Response(null, { status: 204 })
      }

      if (input === `${itemUrl}/user`) {
        if (init?.method === 'DELETE') {
          viewer = null
          return new Response(null, { status: 204 })
        }

        if (init?.method === 'PATCH' && typeof init.body === 'string') {
          const body: unknown = JSON.parse(init.body)
          const status = isObject(body)
            ? LIBRARY_STATUSES.find((option) => option === body.status)
            : undefined

          if (status !== undefined) {
            viewer = { ...DEMO_VIEWER, status }
            return new Response(null, { status: 204 })
          }
        }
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
}

const meta = {
  title: 'Entities/Item/AddInListModal',
  component: AddInListModal,
  tags: ['autodocs'],
  args: {
    data: DEMO_ITEM,
    excludedStatuses: [],
    onAuthorize: fn(),
    onStatusChange: fn(),
  },
  argTypes: {
    data: {
      control: false,
      table: { type: { summary: '{ itemId: string }' } },
    },
    excludedStatuses: {
      control: { type: 'check' },
      options: LIBRARY_STATUSES,
      table: { type: { summary: 'readonly TLibraryStatus[]' } },
    },
    onAuthorize: {
      control: false,
      table: { type: { summary: '() => void' } },
    },
    onStatusChange: {
      control: false,
      table: { type: { summary: 'IAddInListModalProps["onStatusChange"]' } },
    },
  },
  parameters: {
    docs: { story: { inline: false, iframeHeight: 440 } },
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
  render: ({ data, excludedStatuses, onStatusChange }) => (
    <Button
      onClick={() =>
        openAddInListModal({ data, excludedStatuses, onStatusChange })
      }
    >
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
  ),
} satisfies Meta<typeof AddInListModal>

type TStory = StoryObj<typeof meta>

const getStatusDialog = async (canvasElement: HTMLElement) => {
  const preview = within(canvasElement.ownerDocument.body)
  const dialog = await preview.findByRole('dialog')

  return within(dialog)
}

const DocsPreview: TStory = {
  tags: ['!dev'],
  beforeEach: () => setupItemApi(null),
  render: () => (
    <Button onClick={() => openAddInListModal({ data: DEMO_ITEM })}>
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
  ),
}

const WithoutEntry: TStory = {
  beforeEach: () => setupItemApi(null),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getStatusDialog(canvasElement)
    const { item } = getEntitiesText('ru')
    const watching = await dialog.findByRole('button', {
      name: item.addInListModal.actions.inProgress,
    })
    await waitFor(async () => {
      await expect(watching).toBeVisible()
    })
  },
}

const WithEntry: TStory = {
  beforeEach: () => setupItemApi(DEMO_VIEWER),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getStatusDialog(canvasElement)
    const { item } = getEntitiesText('ru')
    const remove = await dialog.findByRole('button', {
      name: item.addInListModal.remove,
    })
    const rewatch = await dialog.findByRole('button', {
      name: item.addInListModal.rewatch,
    })
    await waitFor(async () => {
      await expect(remove).toBeVisible()
      await expect(rewatch).toBeVisible()
    })
  },
}

const Guest: TStory = {
  beforeEach: () => setupItemApi(undefined),
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = await getStatusDialog(canvasElement)
    const { authModal, item, noAuthorizeModal } = getEntitiesText('ru')
    const accessCodeInput = await dialog.findByPlaceholderText(
      noAuthorizeModal.fields.accessCode,
    )
    await waitFor(async () => {
      await expect(accessCodeInput).toBeVisible()
    })

    await fireEvent.input(accessCodeInput, {
      target: { value: DEMO_ACCESS_CODE },
    })
    await expect(accessCodeInput).toHaveValue(DEMO_ACCESS_CODE)
    await userEvent.click(
      dialog.getByRole('button', { name: authModal.actions.signIn }),
    )

    const planned = await preview.findByRole('button', {
      name: item.addInListModal.actions.planned,
    })
    await waitFor(async () => {
      await expect(planned).toBeVisible()
    })
  },
}

const ChangeStatus: TStory = {
  beforeEach: () => setupItemApi(null),
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: TRIGGER_LABEL }))

    const dialog = await getStatusDialog(canvasElement)
    const { item } = getEntitiesText('ru')
    await userEvent.click(
      await dialog.findByRole('button', {
        name: item.addInListModal.actions.planned,
      }),
    )

    await waitFor(async () => {
      await expect(args.onStatusChange).toHaveBeenCalledWith('planned')
    })
  },
}

export { DocsPreview, WithoutEntry, WithEntry, Guest, ChangeStatus }
export default meta
