'use client'

import Link from 'next/link'
import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useMobileHeader } from './useMobileHeader'
import st from './MobileHeader.module.scss'

const MobileHeader = () => {
  const {
    chevron,
    handleMenuNavigate,
    handleMenuOpenChange,
    homeLabel,
    isMenuOpen,
  } = useMobileHeader()

  return (
    <header className={st.root}>
      <Dropdown
        align="start"
        content={
          <nav>
            <Text
              className={st.link}
              render={<Link href="/" onNavigate={handleMenuNavigate} />}
            >
              {homeLabel}
            </Text>
          </nav>
        }
        isOpen={isMenuOpen}
        onOpenChange={handleMenuOpenChange}
      >
        <Text
          className={st.trigger}
          fontSize={20}
          render={<span />}
          weight={700}
        >
          {homeLabel}
          <Icon name={chevron} size={20} />
        </Text>
      </Dropdown>
    </header>
  )
}

export { MobileHeader }
