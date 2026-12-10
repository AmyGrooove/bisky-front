import type { MouseEvent } from 'react'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { ROUTES } from '@routes/shared/static/ROUTES'

const useSupportModal = () => {
  const text = useEntitiesText()

  const documents = [
    { href: ROUTES.terms, label: text.noAuthorizeModal.legal.terms },
    { href: ROUTES.privacy, label: text.noAuthorizeModal.legal.privacy },
    { href: ROUTES.rules, label: text.noAuthorizeModal.legal.rules },
  ]
  const copyrightYear = new Date().getFullYear()

  const handleSocialClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.getAttribute('href') === '#') {
      event.preventDefault()
    }
  }

  return { copyrightYear, documents, handleSocialClick, text }
}

export { useSupportModal }
