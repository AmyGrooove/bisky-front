import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { Text } from '@shared/ui/Text'
import { useFooter } from './useFooter'
import st from './Footer.module.scss'

const Footer = () => {
  const { copyright, apiDocsHref, apiDocsLabel } = useFooter()

  return (
    <footer className={st.root}>
      <div className={st.brand}>
        <MiniLogo size="small" />
        <Text className={st.copyright} fontSize={12} render={<small />}>
          {copyright}
        </Text>
      </div>
      {apiDocsHref !== undefined && (
        <nav>
          <a className={st.link} href={apiDocsHref}>
            <Text render={<span />}>{apiDocsLabel}</Text>
          </a>
        </nav>
      )}
    </footer>
  )
}

export { Footer }
