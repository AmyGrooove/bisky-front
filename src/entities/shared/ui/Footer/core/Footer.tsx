'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { useSharedText } from '@shared/hooks/useSharedText'
import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { Text } from '@shared/ui/Text'
import { useFooter } from './useFooter'
import st from './Footer.module.scss'

const Footer = () => {
  const text = useEntitiesText()
  const sharedText = useSharedText()
  const { apiDocsHref, year } = useFooter()

  return (
    <footer className={st.root}>
      <div className={st.brand}>
        <MiniLogo variant="small" />
        <Text className={st.copyright} fontSize={12} render={<small />}>
          {text.footer.copyright({ brand: sharedText.brand.name, year })}
        </Text>
      </div>
      {apiDocsHref !== undefined && (
        <nav>
          <a className={st.link} href={apiDocsHref}>
            <Text render={<span />}>{text.footer.apiDocsLabel}</Text>
          </a>
        </nav>
      )}
    </footer>
  )
}

export { Footer }
