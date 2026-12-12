'use client'

import Link from 'next/link'

import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { useBar } from './useBar'
import st from './Bar.module.scss'

const Bar = () => {
  const { homeHref, isHomeSelected, text } = useBar()

  return (
    <nav className={st.root}>
      <Link
        className={cn(st.link, { [st.link_selected]: isHomeSelected })}
        href={homeHref}
      >
        <Icon name="home" size={20} />
        {text.bar.home}
      </Link>
    </nav>
  )
}

export { Bar }
