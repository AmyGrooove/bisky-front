import { Primary, Title } from '@storybook/addon-docs/blocks'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, screen } from 'storybook/test'
import { MobileHeader } from '../core/MobileHeader'

const meta = {
  title: 'Entities/Shared/MobileHeader',
  component: MobileHeader,
  tags: ['autodocs'],
  globals: {
    viewport: { value: '390-640', isRotated: false },
  },
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    docs: {
      story: { inline: false, iframeHeight: '160px' },
      page: () => (
        <>
          <Title />
          <div style={{ maxWidth: 390 }}>
            <Primary />
          </div>
        </>
      ),
    },
  },
} satisfies Meta<typeof MobileHeader>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
}

const OpenMenu: TStory = {
  name: 'Открытое меню',
  play: async (context) => {
    const { canvas, userEvent } = context

    await userEvent.click(canvas.getByRole('button', { name: 'Главная' }))

    const homeLink = await screen.findByRole('link', { name: 'Главная' })

    await expect(homeLink).toHaveAttribute('href', '/')
  },
}

export { DocsPreview, OpenMenu }
export default meta
