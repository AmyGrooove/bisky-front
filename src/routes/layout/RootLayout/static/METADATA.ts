import type { Metadata } from 'next'
import { SHARED_DICTIONARY } from '@shared/static/SHARED_DICTIONARY'

const METADATA: Metadata = {
  title: SHARED_DICTIONARY.brand.name,
  icons: {
    icon: '/favicon.svg',
  },
}

export { METADATA }
