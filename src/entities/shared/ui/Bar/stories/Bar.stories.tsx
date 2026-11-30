import { DocsStory, Title } from '@storybook/addon-docs/blocks'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Bar } from '../core/Bar'

const meta = {
  title: 'Entities/Shared/Bar',
  component: Bar,
  tags: ['autodocs'],
  globals: {
    viewport: { value: '414-320' },
  },
  parameters: {
    layout: 'fullscreen',
    nextjs: {
      appDirectory: true,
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
  name: 'Активная ссылка',
  tags: ['!dev'],
}

const OnHome: TStory = {
  name: 'Активная ссылка',
}

const AwayFromHome: TStory = {
  name: 'Неактивная ссылка',
  parameters: {
    nextjs: { navigation: { pathname: '/preview' } },
  },
}

export { DocsPreview, OnHome, AwayFromHome }
export default meta
