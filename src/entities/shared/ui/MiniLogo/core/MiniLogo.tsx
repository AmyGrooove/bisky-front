'use client'

import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@shared/functions/utility/cn'
import { Text } from '@shared/ui/Text'
import { useMiniLogo } from './useMiniLogo'
import st from './MiniLogo.module.scss'
import type { IMiniLogoProps } from '../types/IMiniLogoProps'

const MiniLogo = (props: IMiniLogoProps) => {
  const { brandName, className, fontSize, handleNavigate, href, iconSize } =
    useMiniLogo(props)

  return (
    <Link
      href={href}
      onNavigate={handleNavigate}
      className={cn(st.root, className)}
    >
      <Image
        src="/favicon.svg"
        alt=""
        width={iconSize}
        height={iconSize}
        className={st.icon}
      />
      <Text render={<span />} fontSize={fontSize} weight={700}>
        {brandName}
      </Text>
    </Link>
  )
}

export { MiniLogo }
