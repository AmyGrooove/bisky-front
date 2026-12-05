import { FooterContent } from './FooterContent'
import { useFooter } from './useFooter'

const Footer = () => {
  const { copyrightYear } = useFooter()

  return <FooterContent copyrightYear={copyrightYear} />
}

export { Footer }
