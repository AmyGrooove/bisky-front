import { usePathname } from 'next/navigation'

const useBar = () => {
  const pathname = usePathname()

  const homeHref = '/'
  const isHomeSelected = pathname === homeHref

  return { homeHref, isHomeSelected }
}

export { useBar }
