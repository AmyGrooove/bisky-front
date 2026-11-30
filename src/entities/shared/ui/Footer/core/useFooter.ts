import { ENV } from '@shared/static/ENV'

const useFooter = () => {
  const year = new Date().getFullYear()
  const apiUrl = ENV.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '')
  const apiDocsHref =
    apiUrl === undefined || apiUrl === '' ? undefined : `${apiUrl}/docs`

  return { apiDocsHref, year }
}

export { useFooter }
