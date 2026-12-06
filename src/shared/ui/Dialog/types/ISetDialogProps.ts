import type { ReactNode } from 'react'
import type { TDialogVariant } from './TDialogVariant'

interface ISetDialogProps {
  content: ReactNode

  variant?: TDialogVariant
  title?: ReactNode
}

export type { ISetDialogProps }
