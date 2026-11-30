import { getLocale } from 'next-intl/server'
import { getSharedText } from '@shared/hooks/useSharedText/functions/getSharedText'
import type { Metadata } from 'next'

const generateMetadata = async (): Promise<Metadata> => {
  const locale = await getLocale()
  const text = getSharedText(locale)

  return {
    title: text.brand.name,
    icons: {
      icon: '/favicon.svg',
    },
  }
}

export { generateMetadata }
