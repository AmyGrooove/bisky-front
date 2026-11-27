import { Primary, Title } from '@storybook/addon-docs/blocks'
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
          <div style={{ maxWidth: 414 }}>
            <Primary />
          </div>
        </>
      ),
    },
  },
} satisfies Meta<typeof Bar>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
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
