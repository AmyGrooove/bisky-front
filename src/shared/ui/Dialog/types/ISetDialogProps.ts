import type { ReactNode } from 'react'
import type { TDialogVariant } from './TDialogVariant'

interface ISetDialogProps {
  content: ReactNode

  isTitleHidden?: boolean
  variant?: TDialogVariant
  title?: ReactNode
}

export type { ISetDialogProps }
