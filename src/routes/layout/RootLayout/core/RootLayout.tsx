import { Footer } from '@entities/shared/ui/Footer'
import { AppProviders } from './AppProviders'
import { GlassDistortionFilter } from './GlassDistortionFilter'

import { useRootLayout } from './useRootLayout'

import type { IRootLayoutProps } from '../types/IRootLayoutProps'

const RootLayout = (props: IRootLayoutProps) => {
  const { children, className } = useRootLayout(props)

  return (
    <html className={className} lang="ru">
      <body>
        <GlassDistortionFilter />
        <AppProviders>
          {children}
          <Footer />
        </AppProviders>
      </body>
    </html>
  )
}

export { RootLayout }
