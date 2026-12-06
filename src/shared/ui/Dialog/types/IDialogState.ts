import type { ReactNode } from 'react'
import type { TDialogVariant } from './TDialogVariant'

interface IDialogState {
  content: ReactNode | null
  isOpen: boolean

  variant?: TDialogVariant
  title?: ReactNode
}

export type { IDialogState }
