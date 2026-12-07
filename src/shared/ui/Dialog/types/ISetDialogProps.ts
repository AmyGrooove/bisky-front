import type { ReactNode } from 'react'

interface ISetDialogProps {
  content: ReactNode

  initialFocusSelector?: string
  title?: ReactNode
}

export type { ISetDialogProps }
