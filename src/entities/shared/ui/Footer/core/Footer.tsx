'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isNil } from '@shared/functions/checks/isNil'
import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { Text } from '@shared/ui/Text'
import { useFooter } from './useFooter'
import st from './Footer.module.scss'

const Footer = () => {
  const text = useEntitiesText()
  const { apiDocsHref, year } = useFooter()

  return (
    <footer className={st.root}>
      <div className={st.brand}>
        <MiniLogo variant="small" />
        <Text className={st.copyright} fontSize={12} render={<small />}>
          {text.footer.copyright({ brand: text.brand.name, year })}
        </Text>
      </div>
      {!isNil(apiDocsHref) && (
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
