import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
import { ENV } from '@shared/static/ENV'

const useFooter = () => {
  const { apiDocsLabel, copyright: formatCopyright } =
    ENTITIES_DICTIONARY.footer
  const copyright = formatCopyright(new Date().getFullYear())

  const apiUrl = ENV.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '')
  const apiDocsHref =
    apiUrl === undefined || apiUrl === '' ? undefined : `${apiUrl}/docs`

  return { copyright, apiDocsHref, apiDocsLabel }
}

export { useFooter }
