import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { MINI_LOGO_SIZES } from '../static/MINI_LOGO_SIZES'
import type { IMiniLogoProps } from '../types/IMiniLogoProps'
import type { LinkProps } from 'next/link'

const useMiniLogo = (props: IMiniLogoProps) => {
  const { className, size = 'medium' } = props

  const { fontSize, iconSize } = MINI_LOGO_SIZES[size]
  const brandName = DICTIONARY.brand.name

  const href = '/'
  const handleNavigate: NonNullable<LinkProps['onNavigate']> = (event) => {
    const { pathname, search, hash } = window.location

    if (pathname === href && search === '' && hash === '') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return { brandName, className, fontSize, handleNavigate, href, iconSize }
}

export { useMiniLogo }
