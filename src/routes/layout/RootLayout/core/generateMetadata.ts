import { getLocale } from 'next-intl/server'
import { getEntitiesText } from '@entities/shared/hooks/useEntitiesText/functions/getEntitiesText'
import { PUBLIC_IMAGES } from '@entities/shared/static/PUBLIC_IMAGES'
import { ENV } from '@shared/static/ENV'
import type { Metadata } from 'next'

const generateMetadata = async (): Promise<Metadata> => {
  const locale = await getLocale()
  const text = getEntitiesText(locale)

  return {
    metadataBase: new URL(ENV.SITE_URL),
    title: text.brand.name,
    icons: {
      icon: [
        {
          url: PUBLIC_IMAGES.favicons.ico,
          sizes: '16x16 48x48',
          type: 'image/x-icon',
        },
        ...Object.entries(PUBLIC_IMAGES.favicons.png).map(([size, url]) => ({
          url,
          sizes: `${size}x${size}`,
          type: 'image/png',
        })),
        {
          url: PUBLIC_IMAGES.favicons.svg,
          sizes: 'any',
          type: 'image/svg+xml',
        },
      ],
      apple: {
        url: PUBLIC_IMAGES.favicons.appleTouchIcon,
        sizes: '180x180',
        type: 'image/png',
      },
    },
    openGraph: {
      title: text.brand.name,
      images: [
        { url: PUBLIC_IMAGES.images.openGraph, width: 538, height: 280 },
      ],
    },
  }
}

export { generateMetadata }
