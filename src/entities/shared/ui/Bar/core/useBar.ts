import { usePathname } from 'next/navigation'
import { DICTIONARY } from '@entities/services/static/DICTIONARY'

const useBar = () => {
  const pathname = usePathname()

  const homeHref = '/'
  const { home: homeLabel } = DICTIONARY.bar
  const isHomeSelected = pathname === homeHref

  return { homeHref, homeLabel, isHomeSelected }
}

export { useBar }
