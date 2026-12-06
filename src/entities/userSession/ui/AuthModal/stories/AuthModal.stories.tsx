import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { fn } from 'storybook/test'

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
} satisfies Meta<typeof AuthModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => (
    <Button onClick={() => openAuthModal()}>
      <Text render={<span />}>{TRIGGER_LABEL}</Text>
    </Button>
  ),
}

const SignIn: TStory = {
  render: (args) => {
    const handleOpen = () => {
      openAuthModal(args)
    }

    return (
      <Button onClick={handleOpen}>
        <Text render={<span />}>{TRIGGER_LABEL}</Text>
      </Button>
    )
  },
}

export { DocsPreview, SignIn }
export default meta
