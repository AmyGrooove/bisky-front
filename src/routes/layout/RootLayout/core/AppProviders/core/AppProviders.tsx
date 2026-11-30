'use client'

import { DialogProvider } from '@providers/DialogProvider'
import { QueryProvider } from '@providers/QueryProvider'
import { ToastProvider } from '@providers/ToastProvider'
import { TooltipProvider } from '@providers/TooltipProvider'
import { TEXT_LOCALE_CONTEXT } from '@shared/hooks/useText/static/TEXT_LOCALE_CONTEXT'

import { useAppProviders } from './useAppProviders'

import type { IAppProvidersProps } from '../types/IAppProvidersProps'

const AppProviders = (props: IAppProvidersProps) => {
  const { children, locale } = useAppProviders(props)

  return (
    <TEXT_LOCALE_CONTEXT value={locale}>
      <TooltipProvider>
        <QueryProvider>
          <ToastProvider>
            <DialogProvider>{children}</DialogProvider>
          </ToastProvider>
        </QueryProvider>
      </TooltipProvider>
    </TEXT_LOCALE_CONTEXT>
  )
}

export { AppProviders }
