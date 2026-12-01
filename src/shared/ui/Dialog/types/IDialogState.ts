import type { ReactNode } from 'react'

interface IDialogState {
  content: ReactNode | null
  isOpen: boolean

  isTitleHidden?: boolean
  size?: 'compact' | 'default'
  title?: ReactNode
}

export type { IDialogState }
