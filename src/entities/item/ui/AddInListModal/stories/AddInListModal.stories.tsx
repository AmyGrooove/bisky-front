import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { useMemo } from 'react'
import { fn } from 'storybook/test'

import type { IItemResponse } from '@entities/item/api/useGetItem'
import { QUERY_KEYS } from '@entities/shared/static/QUERY_KEYS'
import { isNil } from '@shared/functions/checks/isNil'
import { isObject } from '@shared/functions/checks/isObject'
import { Box } from '@shared/ui/Box'
import { Text } from '@shared/ui/Text'

import { AddInListModal } from '..'
import type { IAddInListModalProps } from '..'
import { LIBRARY_STATUSES } from '../static/LIBRARY_STATUSES'

const DEMO_VIEWER = {
  userItemId: '000000000000000000000002',
  status: 'inProgress',
  rating: null,
  isFavorite: false,
  note: null,
  attempts: [],
} satisfies NonNullable<IItemResponse['viewer']>

interface IStoryPreviewProps {
  args: IAddInListModalProps
  viewer: IItemResponse['viewer']
}

const StoryPreview = (props: IStoryPreviewProps) => {
  const { args, viewer } = props
  const { data } = args
  const { itemId } = data

  const client = useMemo(() => {
    const queryKey = QUERY_KEYS.item.detail(itemId)
    const mutationCache = new MutationCache({
      onMutate: (variables, mutation) => {
        const body = isObject(variables) ? variables.body : undefined
        const status = isObject(body)
          ? LIBRARY_STATUSES.find((option) => option === body.status)
          : undefined

        mutation.setOptions({
          ...mutation.options,
          mutationFn: () => {
            queryClient.setQueryData<Pick<IItemResponse, 'viewer'>>(queryKey, {
              viewer: isNil(status) ? null : { ...DEMO_VIEWER, status },
            })

            return Promise.resolve()
          },
        })
      },
    })
    const queryClient = new QueryClient({ mutationCache })

    queryClient.setQueryDefaults(queryKey, { enabled: false })
    queryClient.setQueryData<Pick<IItemResponse, 'viewer'>>(queryKey, {
      viewer,
    })

    return queryClient
  }, [itemId, viewer])

  return (
    <QueryClientProvider client={client}>
      <AddInListModal {...args} />
    </QueryClientProvider>
  )
}

const meta = {
  title: 'Entities/Item/AddInListModal',
  component: AddInListModal,
  tags: ['autodocs'],
  args: {
    data: { itemId: '000000000000000000000001' },
    excludedStatuses: [],
    onAuthorize: fn(),
    onStatusChange: fn(),
  },
  argTypes: {
    data: {
      control: false,
      table: {
        type: { summary: '{ itemId: string }' },
      },
    },
    excludedStatuses: {
      control: { type: 'check' },
      options: LIBRARY_STATUSES,
      table: {
        type: { summary: 'readonly TLibraryStatus[]' },
      },
    },
    onAuthorize: {
      control: false,
      table: {
        type: { summary: '() => void' },
      },
    },
    onStatusChange: {
      control: false,
      table: {
        type: { summary: 'IAddInListModalProps["onStatusChange"]' },
      },
    },
  },
  render: (args) => <StoryPreview args={args} viewer={null} />,
} satisfies Meta<typeof AddInListModal>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const LibraryStates: TStory = {
  name: 'Добавление и редактирование записи',
  render: (args) => (
    <Box alignItems="start" flexWrap="wrap" gap={24}>
      <Box
        flexDirection="column"
        gap={12}
        render={<section />}
        style={{ flex: '1 1 16rem', minWidth: 0 }}
      >
        <Text render={<h3 />} weight={700}>
          Нет записи
        </Text>
        <StoryPreview args={args} viewer={null} />
      </Box>
      <Box
        flexDirection="column"
        gap={12}
        render={<section />}
        style={{ flex: '1 1 16rem', minWidth: 0 }}
      >
        <Text render={<h3 />} weight={700}>
          Есть запись
        </Text>
        <StoryPreview args={args} viewer={DEMO_VIEWER} />
      </Box>
    </Box>
  ),
}

const Guest: TStory = {
  name: 'Без авторизации',
  render: (args) => <StoryPreview args={args} viewer={undefined} />,
}

export { DocsPreview, LibraryStates, Guest }
export default meta
