import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import { ENV } from '@shared/static/ENV'
import type { IFooterContentProps } from '../types/IFooterContentProps'

const useFooterContent = (props: IFooterContentProps) => {
  const { copyrightYear } = props

  const text = useEntitiesText()

  const apiUrl = ENV.NEXT_PUBLIC_API_URL?.trim().replace(/\/+$/, '')
  const apiDocsHref =
    isNil(apiUrl) || isEmptyString(apiUrl) ? undefined : `${apiUrl}/docs`

  return { apiDocsHref, copyrightYear, text }
}

export { useFooterContent }
