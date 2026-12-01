import type { ReactNode } from 'react'

interface ISetDialogProps {
  content: ReactNode

  isTitleHidden?: boolean
  size?: 'compact' | 'default'
  title?: ReactNode
}

export type { ISetDialogProps }
