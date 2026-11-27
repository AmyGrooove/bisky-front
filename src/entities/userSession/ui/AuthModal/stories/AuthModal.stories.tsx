import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fn } from 'storybook/test'

import { DICTIONARY } from '@entities/services/static/DICTIONARY'

import { AuthModal } from '../core/AuthModal'

const { actions, fields } = DICTIONARY.authModal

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
      table: {
        type: { summary: '() => void' },
      },
    },
  },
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
        </QueryClientProvider>
      )
    },
  ],
} satisfies Meta<typeof AuthModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const Password: TStory = {
  name: 'Вход по паролю',
}

const AccessCode: TStory = {
  name: 'Вход по секретному коду',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: actions.signInWithCode }),
    )
    await canvas.findByLabelText(fields.accessCode)
  },
}

const PasswordRecovery: TStory = {
  name: 'Восстановление пароля',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: actions.forgotPassword }),
    )
    await userEvent.type(
      canvas.getByLabelText(fields.email),
      'demo@example.test',
    )
    await userEvent.click(
      canvas.getByRole('button', { name: actions.sendCode }),
    )
    await canvas.findByLabelText(fields.code)
  },
}

export { DocsPreview, Password, AccessCode, PasswordRecovery }
export default meta
