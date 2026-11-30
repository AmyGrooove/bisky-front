import { usePathname } from 'next/navigation'
import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'

const useBar = () => {
  const pathname = usePathname()

  const homeHref = '/'
  const { home: homeLabel } = ENTITIES_DICTIONARY.bar
  const isHomeSelected = pathname === homeHref

  return { homeHref, homeLabel, isHomeSelected }
}

export { useBar }
