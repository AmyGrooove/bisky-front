import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { ENV } from '@shared/static/ENV'
import { Footer } from '../core/Footer'

const LOCAL_API_URL = 'http://localhost:3000'

const mockApiUrl = (apiUrl: string | undefined) => {
  const previousApiUrl = ENV.NEXT_PUBLIC_API_URL
  Object.assign(ENV, { NEXT_PUBLIC_API_URL: apiUrl })

  return () => {
    Object.assign(ENV, { NEXT_PUBLIC_API_URL: previousApiUrl })
  }
}

const meta = {
  title: 'Entities/Shared/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: { inline: false },
    },
  },
} satisfies Meta<typeof Footer>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  beforeEach: () => mockApiUrl(undefined),
  render: () => <Footer />,
}

const WithApiDocs: TStory = {
  beforeEach: () => mockApiUrl(LOCAL_API_URL),
}

const WithoutApiDocs: TStory = {
  beforeEach: () => mockApiUrl(undefined),
}

export { DocsPreview, WithApiDocs, WithoutApiDocs }
export default meta
