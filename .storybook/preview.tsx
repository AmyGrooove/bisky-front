import {
  ArgTypes,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from '@storybook/addon-docs/blocks'
import type { Preview } from '@storybook/nextjs-vite'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import { TooltipProvider } from '../src/providers/TooltipProvider'
import '../src/shared/styles/global.scss'
import './docs/docsBackground.css'

const preview: Preview = {
  globalTypes: {
    colorTheme: {
      description: 'Color theme',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'default', title: 'Default' },
          { value: 'bisky', title: 'Bisky' },
        ],
      },
    },
  },
  initialGlobals: {
    colorTheme: 'default',
  },
  beforeAll: () => {
    const applyColorTheme = (colorTheme: unknown) => {
      if (colorTheme === 'bisky') {
        document.body.dataset.colorTheme = 'bisky'
      } else {
        delete document.body.dataset.colorTheme
      }
    }

    const docsBody =
      window.frameElement?.closest('[data-story-block]')?.ownerDocument.body

    if (docsBody) {
      const syncColorTheme = () => {
        applyColorTheme(docsBody.dataset.colorTheme)
      }
      const observer = new MutationObserver(syncColorTheme)

      syncColorTheme()
      observer.observe(docsBody, { attributeFilter: ['data-color-theme'] })

      return () => observer.disconnect()
    }

    const channel = addons.getChannel()
    const handleLocalGlobals = function (
      this: { source?: string },
      event: { globals: { colorTheme?: unknown } },
    ) {
      if (this.source === undefined) {
        applyColorTheme(event.globals.colorTheme)
      }
    }

    channel.on(SET_GLOBALS, handleLocalGlobals)
    channel.on(GLOBALS_UPDATED, handleLocalGlobals)

    return () => {
      channel.off(SET_GLOBALS, handleLocalGlobals)
      channel.off(GLOBALS_UPDATED, handleLocalGlobals)
    }
  },
  decorators: [
    (Story) => {
      return (
        <TooltipProvider>
          <svg style={{ display: 'none' }}>
            <filter
              id="glass-distortion"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              filterUnits="objectBoundingBox"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.01 0.01"
                numOctaves="1"
                seed="5"
                result="turbulence"
              />
              <feComponentTransfer in="turbulence" result="mapped">
                <feFuncR
                  type="gamma"
                  amplitude="1"
                  exponent="10"
                  offset="0.5"
                />
                <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
                <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
              </feComponentTransfer>
              <feGaussianBlur
                in="turbulence"
                stdDeviation="3"
                result="softMap"
              />
              <feSpecularLighting
                in="softMap"
                surfaceScale="5"
                specularConstant="1"
                specularExponent="100"
                lightingColor="white"
                result="specLight"
              >
                <fePointLight x="-200" y="-200" z="300" />
              </feSpecularLighting>
              <feComposite
                in="specLight"
                operator="arithmetic"
                k1="0"
                k2="1"
                k3="1"
                k4="0"
                result="litImage"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="softMap"
                scale="150"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </svg>
          <Story />
        </TooltipProvider>
      )
    },
  ],
  parameters: {
    docs: {
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description of="meta" />
          <Primary />
          <ArgTypes />
          <Stories includePrimary={false} />
        </>
      ),
    },
    nextjs: { appDirectory: true },
    backgrounds: {
      default: 'dark',
      values: [
        {
          name: 'dark',
          value: 'var(--color-dark-strong)',
        },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
}

export default preview
