'use client'

import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { isNil } from '@shared/functions/checks/isNil'
import { Text } from '@shared/ui/Text'
import type { IFooterContentProps } from '../types/IFooterContentProps'
import { useFooterContent } from './useFooterContent'
import st from './FooterContent.module.scss'

const FooterContent = (props: IFooterContentProps) => {
  const { apiDocsHref, copyrightYear, text } = useFooterContent(props)

  return (
    <footer className={st.root}>
      <div className={st.brand}>
        <MiniLogo size="small" />
        <Text className={st.copyright} render={<small />}>
          {text.footer.copyright({
            brand: text.brand.name,
            year: copyrightYear,
          })}
        </Text>
      </div>
      {!isNil(apiDocsHref) && (
        <nav>
          <Text className={st.link} render={<a href={apiDocsHref} />}>
            {text.footer.apiDocsLabel}
          </Text>
        </nav>
      )}
    </footer>
  )
}

export { FooterContent }
