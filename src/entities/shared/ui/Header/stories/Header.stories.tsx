import type { Decorator, Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { useState } from 'react'
import { expect, waitFor, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import type { IWhoamiResponse } from '@entities/user/api/useGetWhoami'
import { DialogProvider } from '@providers/DialogProvider'
import { ToastProvider } from '@providers/ToastProvider'
import { ApiError } from '@shared/static/ApiError'
import { Header } from '../core/Header'

const ACCOUNT = {
  user: {
    userId: '507f1f77bcf86cd799439011',
    username: 'alina',
    displayName: 'Алина',
    avatarUrl: null,
    role: 'user',
    language: 'ru',
  },
  session: {
    sessionId: '507f1f77bcf86cd799439012',
    country: 'ru',
    expiresAt: '2099-01-01T00:00:00.000Z',
  },
} satisfies IWhoamiResponse

const withAccount = (
  account?: IWhoamiResponse | Promise<IWhoamiResponse> | Error,
): Decorator => {
  const AccountDecorator: Decorator = (Story) => {
    const [queryClient] = useState(
      () =>
        new QueryClient({
          defaultOptions: {
            queries: {
              retry: false,
              persister: async () => {
                if (account === undefined) {
                  throw new ApiError({
                    code: 'UNAUTHORIZED',
                    details: null,
                    message: 'Вход не выполнен.',
                    status: 401,
                  })
                }

                if (account instanceof Error) {
                  throw account
                }

                return account
              },
            },
          },
          mutationCache: new MutationCache({
            onMutate: () => {
              throw new Error('Изменения аккаунта недоступны в этой истории.')
            },
          }),
        }),
    )

    return (
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <DialogProvider>
            <Story />
          </DialogProvider>
        </ToastProvider>
      </QueryClientProvider>
    )
  }

  return AccountDecorator
}

const meta = {
  title: 'Entities/Shared/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Header>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  decorators: [withAccount()],
  render: () => <Header />,
}

const Guest: TStory = {
  decorators: [withAccount()],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const text = getEntitiesText('ru')
    const signIn = await canvas.findByRole('button', {
      name: text.authModal.actions.signIn,
    })
    await userEvent.click(signIn)

    const preview = within(canvasElement.ownerDocument.body)
    const dialog = within(await preview.findByRole('dialog'))
    const accessCode = dialog.getByPlaceholderText(
      text.noAuthorizeModal.fields.accessCode,
    )
    await waitFor(async () => {
      await expect(accessCode).toBeVisible()
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(signIn).toHaveFocus()
    })
  },
}

const SignedIn: TStory = {
  decorators: [withAccount(ACCOUNT)],
  play: async ({ canvas, canvasElement, userEvent }) => {
    const { header } = getEntitiesText('ru')
    const profile = await canvas.findByRole('button', {
      name: ACCOUNT.user.displayName,
    })
    profile.focus()
    await userEvent.keyboard('{Enter}')

    const preview = within(canvasElement.ownerDocument.body)
    const copyUsername = await preview.findByRole('button', {
      name: header.copyUsername,
    })
    await waitFor(async () => {
      await expect(copyUsername).toBeVisible()
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(profile).toHaveFocus()
    })
  },
}

const Loading: TStory = {
  decorators: [withAccount(new Promise<IWhoamiResponse>(() => {}))],
}

const AccountUnavailable: TStory = {
  decorators: [withAccount(new Error('Не удалось загрузить аккаунт.'))],
}

export { DocsPreview, Guest, SignedIn, Loading, AccountUnavailable }
export default meta
