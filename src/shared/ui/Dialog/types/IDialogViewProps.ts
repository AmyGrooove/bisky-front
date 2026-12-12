import type { ReactNode, RefObject } from 'react'

interface IDialogViewProps {
  content: ReactNode
  isOpen: boolean
  popupRef: RefObject<HTMLDivElement | null>
  title: ReactNode
  onOpenChange: (isOpen: boolean) => void
  onOpenChangeComplete: (isOpen: boolean) => void

  initialFocus?: () => HTMLElement | false
}

export type { IDialogViewProps }
