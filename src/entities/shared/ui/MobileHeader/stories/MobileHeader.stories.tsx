import { Primary, Title } from '@storybook/addon-docs/blocks'
import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, waitFor, within } from 'storybook/test'

import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { MobileHeader } from '../core/MobileHeader'

const meta = {
  title: 'Entities/Shared/MobileHeader',
  component: MobileHeader,
  tags: ['autodocs'],
  globals: {
    viewport: { value: 'mobile2', isRotated: false },
  },
  parameters: {
    layout: 'fullscreen',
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
  render: () => <MobileHeader />,
}

const OpenMenu: TStory = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const { mobileHeader } = getEntitiesText('ru')
    const trigger = canvas.getByRole('button', { name: mobileHeader.home })
    trigger.focus()
    await userEvent.keyboard('{Enter}')

    const preview = within(canvasElement.ownerDocument.body)
    const homeLink = await preview.findByRole('link', {
      name: mobileHeader.home,
    })

    await expect(homeLink).toHaveAttribute('href', '/')

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(trigger).toHaveFocus()
    })
  },
}

export { DocsPreview, OpenMenu }
export default meta
