import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { useState } from 'react'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'
import { Pagination } from '../core/Pagination'

const meta = {
  title: 'Shared/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: {
    onPageChange: fn(),
    page: 1,
    totalPages: 16,
  },
  argTypes: {
    onPageChange: {
      control: false,
      table: { type: { summary: '(page: number) => void' } },
    },
    className: { control: 'text', table: { type: { summary: 'string' } } },
    page: { control: 'number', table: { type: { summary: 'number' } } },
    totalPages: { control: 'number', table: { type: { summary: 'number' } } },
  },
  render: (args) => {
    const [, updateArgs] = useArgs<typeof args>()

    const handlePageChange = (page: number) => {
      args.onPageChange(page)
      updateArgs({ page })
    }

    return <Pagination {...args} onPageChange={handlePageChange} />
  },
} satisfies Meta<typeof Pagination>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const [page, setPage] = useState(1)

    return <Pagination onPageChange={setPage} page={page} totalPages={10} />
  },
}

const Middle: TStory = {
  args: { page: 8 },
}

const FirstPage: TStory = {}

const LastPage: TStory = {
  args: { page: 16 },
}

const FewPages: TStory = {
  args: {
    page: 3,
    totalPages: 5,
  },
}

export { DocsPreview, Middle, FirstPage, LastPage, FewPages }
export default meta
