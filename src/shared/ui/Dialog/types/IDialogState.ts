import type { ReactNode } from 'react'

interface IDialogState {
  content: ReactNode | null
  isOpen: boolean

  autoDialogFocusId?: string
  title?: ReactNode
}

export type { IDialogState }
