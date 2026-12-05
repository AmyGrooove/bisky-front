import type { ReactNode } from 'react'
import type { TDialogVariant } from './TDialogVariant'

interface IDialogViewProps {
  content: ReactNode
  isOpen: boolean
  title: ReactNode
  onOpenChange: (isOpen: boolean) => void
  onOpenChangeComplete: (isOpen: boolean) => void

  isTitleHidden?: boolean
  variant?: TDialogVariant
}

export type { IDialogViewProps }
