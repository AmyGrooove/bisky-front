import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { ENV } from '@shared/static/ENV'

const useFooter = () => {
  const { brand, footer } = DICTIONARY
  const { apiDocsLabel, rightsReserved } = footer
  const year = new Date().getFullYear()
  const copyright = `© ${year} ${brand.name}. ${rightsReserved}`

  const apiUrl = ENV.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '')
  const apiDocsHref =
    apiUrl === undefined || apiUrl === '' ? undefined : `${apiUrl}/docs`

  return { copyright, apiDocsHref, apiDocsLabel }
}

export { useFooter }
