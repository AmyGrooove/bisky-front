import { DocsStory, Title } from '@storybook/addon-docs/blocks'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'

import { Bar } from '../core/Bar'

const meta = {
  title: 'Entities/Shared/Bar',
  component: Bar,
  tags: ['autodocs'],
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      navigation: { pathname: '/' },
    },
    docs: {
      story: { inline: false, height: '160px' },
      page: () => (
        <>
          <Title />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: '1 1 240px', maxWidth: 414, minWidth: 0 }}>
              <DocsStory of={DocsPreview} />
            </div>
            <div style={{ flex: '1 1 240px', maxWidth: 414, minWidth: 0 }}>
              <DocsStory of={AwayFromHome} />
            </div>
          </div>
        </>
      ),
    },
  },
} satisfies Meta<typeof Bar>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => <Bar />,
}

const AwayFromHome: TStory = {
  parameters: {
    nextjs: { navigation: { pathname: '/preview' } },
  },
}

export { DocsPreview, AwayFromHome }
export default meta
