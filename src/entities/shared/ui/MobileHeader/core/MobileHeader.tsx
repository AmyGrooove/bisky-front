'use client'

import Link from 'next/link'

import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useMobileHeader } from './useMobileHeader'
import st from './MobileHeader.module.scss'

const MobileHeader = () => {
  const { handleMenuNavigate, handleMenuOpenChange, isMenuOpen, text } =
    useMobileHeader()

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
              {text.mobileHeader.home}
            </Text>
          </nav>
        }
        isOpen={isMenuOpen}
        onOpenChange={handleMenuOpenChange}
      >
        <button className={st.trigger} type="button">
          <Text className={st.menuLabel} render={<span />}>
            {text.mobileHeader.home}
          </Text>
          <Icon name={isMenuOpen ? 'chevronUp' : 'chevronDown'} size={20} />
        </button>
      </Dropdown>
    </header>
  )
}

export { MobileHeader }
