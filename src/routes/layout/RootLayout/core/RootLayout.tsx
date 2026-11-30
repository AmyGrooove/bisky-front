import { Footer } from '@entities/shared/ui/Footer'
import { AppProviders } from './AppProviders'
import { GlassDistortionFilter } from './GlassDistortionFilter'
import { useRootLayout } from './useRootLayout'

import type { IRootLayoutProps } from '../types/IRootLayoutProps'

const RootLayout = (props: IRootLayoutProps) => {
  const { children, className, locale } = useRootLayout(props)

  return (
    <html className={className} lang={locale}>
      <body>
        <GlassDistortionFilter />
        <AppProviders locale={locale}>
          {children}
          <Footer />
        </AppProviders>
      </body>
    </html>
  )
}

export { RootLayout }
