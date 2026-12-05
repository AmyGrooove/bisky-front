'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import Link from 'next/link'
import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useMobileHeader } from './useMobileHeader'
import st from './MobileHeader.module.scss'

const MobileHeader = () => {
  const text = useEntitiesText()
  const { chevron, handleMenuNavigate, handleMenuOpenChange, isMenuOpen } =
    useMobileHeader()

  return (
    <header className={st.root}>
      <Dropdown
        align="start"
        className={st.menu}
        content={
          <nav>
            <Text
              className={st.link}
              render={<Link href="/" onNavigate={handleMenuNavigate} />}
            >
              {text.mobileHeader.home}
            </Text>
          </nav>
        }
        isOpen={isMenuOpen}
        onOpenChange={handleMenuOpenChange}
      >
        <span className={st.trigger}>
          <Text fontSize={20} render={<span />} weight={700}>
            {text.mobileHeader.home}
          </Text>
          <Icon name={chevron} size={20} />
        </span>
      </Dropdown>
    </header>
  )
}

export { MobileHeader }
