import { useLocale } from 'next-intl'
import { ROBOTO_FONT } from '../static/ROBOTO_FONT'
import type { IRootLayoutProps } from '../types/IRootLayoutProps'

const useRootLayout = (props: IRootLayoutProps) => {
  const { children } = props

  const locale = useLocale()
  const { className } = ROBOTO_FONT
  return { children, className, locale }
}

export { useRootLayout }
