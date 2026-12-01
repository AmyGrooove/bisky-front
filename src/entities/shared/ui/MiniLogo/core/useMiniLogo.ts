import type { LinkProps } from 'next/link'
import type { IMiniLogoProps } from '../types/IMiniLogoProps'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'

const useMiniLogo = (props: IMiniLogoProps) => {
  const {
    className,
    variant = 'big',
    isDisabled = false,
    isOnlyIcon = false,
  } = props

  const text = useEntitiesText()

  const href = '/'
  const handleNavigate: NonNullable<LinkProps['onNavigate']> = (event) => {
    const { pathname, search, hash } = window.location

    if (pathname === href && search === '' && hash === '') {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return {
    className,
    text,
    variant,
    href,
    isDisabled,
    isOnlyIcon,
    handleNavigate,
  }
}

export { useMiniLogo }
