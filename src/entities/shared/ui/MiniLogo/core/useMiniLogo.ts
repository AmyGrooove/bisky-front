import type { LinkProps } from 'next/link'
import type { IMiniLogoProps } from '../types/IMiniLogoProps'

const useMiniLogo = (props: IMiniLogoProps) => {
  const { className, variant = 'big', isDisabled = false } = props

  const href = '/'
  const handleNavigate: NonNullable<LinkProps['onNavigate']> = (event) => {
    const { pathname, search, hash } = window.location

    if (pathname === href && search === '' && hash === '') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return { className, variant, href, isDisabled, handleNavigate }
}

export { useMiniLogo }
