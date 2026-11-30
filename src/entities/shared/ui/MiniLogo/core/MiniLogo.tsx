'use client'

import Link from 'next/link'
import { cn } from '@shared/functions/utility/cn'
import { Text } from '@shared/ui/Text'
import { useMiniLogo } from './useMiniLogo'
import st from './MiniLogo.module.scss'
import type { IMiniLogoProps } from '../types/IMiniLogoProps'
import { SHARED_DICTIONARY } from '@shared/static/SHARED_DICTIONARY'

const MiniLogo = (props: IMiniLogoProps) => {
  const { className, variant, href, isDisabled, handleNavigate } =
    useMiniLogo(props)

  return (
    <Link
      href={href}
      onNavigate={handleNavigate}
      className={cn(st.root, st[`root_${variant}`], className, {
        [st.root_disabled]: isDisabled,
      })}
    >
      <svg
        className={st.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M23.8655 28.2051C33.5423 28.2051 41.6063 32.7039 41.6063 38.1025C41.6063 43.5011 33.5423 47.9999 23.8655 47.9999C14.1888 47.9999 6.12476 43.5011 6.12476 38.1025C6.12476 32.7039 14.1888 28.2051 23.8655 28.2051Z"
          fill="var(--color-accent-lightest)"
        />
        <path
          d="M39.4559 1.31216C42.0095 2.02447 42.0095 9.82244 39.4559 18.3702C36.9024 26.918 32.6016 33.5163 30.048 32.804C27.4944 32.0916 27.4944 24.2937 30.048 15.7459C32.6016 7.19813 36.9024 0.599844 39.4559 1.31216Z"
          fill="var(--color-accent-lightest)"
        />
        <path
          d="M8.54396 1.31211C11.0976 0.599795 15.3984 7.19808 17.952 15.7459C20.5056 24.2936 20.5056 32.0916 17.952 32.8039C15.3984 33.5162 11.0976 26.9179 8.54396 18.3702C5.99036 9.82239 5.99036 2.02442 8.54396 1.31211Z"
          fill="var(--color-accent-lightest)"
        />
      </svg>
      <Text className={st.name}>{SHARED_DICTIONARY.brand.name}</Text>
    </Link>
  )
}

export { MiniLogo }
