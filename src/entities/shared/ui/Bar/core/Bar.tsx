'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import Link from 'next/link'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useBar } from './useBar'
import st from './Bar.module.scss'

const Bar = () => {
  const text = useEntitiesText()
  const { homeHref, isHomeSelected } = useBar()

  return (
    <nav className={st.root}>
      <Link
        className={cn(st.link, { [st.link_selected]: isHomeSelected })}
        href={homeHref}
      >
        <Icon name="home" size={20} />
        <Text className={st.linkText} render={<span />}>
          {text.bar.home}
        </Text>
      </Link>
    </nav>
  )
}

export { Bar }
