import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { ENV } from '@shared/static/ENV'

const useFooter = () => {
  const year = new Date().getFullYear()
  const apiUrl = ENV.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '')
  const apiDocsHref =
    isNil(apiUrl) || isEmptyString(apiUrl) ? undefined : `${apiUrl}/docs`

  return { apiDocsHref, year }
}

export { useFooter }
