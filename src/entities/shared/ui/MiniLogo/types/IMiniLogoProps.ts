import type { MINI_LOGO_SIZES } from '../static/MINI_LOGO_SIZES'

interface IMiniLogoProps {
  className?: string
  size?: keyof typeof MINI_LOGO_SIZES
}

export type { IMiniLogoProps }
