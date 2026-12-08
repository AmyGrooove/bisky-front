import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { ROUTES } from '@routes/shared/static/ROUTES'

const useSupportModal = () => {
  const text = useEntitiesText()
  const { legal } = text.noAuthorizeModal

  const documents = [
    { href: ROUTES.terms, label: legal.terms },
    { href: ROUTES.privacy, label: legal.privacy },
    { href: ROUTES.rules, label: legal.rules },
  ]
  const copyright = text.footer.copyright({
    brand: text.brand.name,
    year: new Date().getFullYear(),
  })

  return { copyright, documents }
}

export { useSupportModal }
