import { usePathname } from 'next/navigation'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'

const useBar = () => {
  const text = useEntitiesText()
  const pathname = usePathname()

  const homeHref = '/'
  const isHomeSelected = pathname === homeHref

  return { homeHref, isHomeSelected, text }
}

export { useBar }
