import type { ReactNode } from 'react'

interface IDialogState {
  content: ReactNode | null
  isOpen: boolean

  initialFocusSelector?: string
  title?: ReactNode
}

export type { IDialogState }
