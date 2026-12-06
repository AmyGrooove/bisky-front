import type { ReactNode } from 'react'

interface IRevealProps {
  children: ReactNode | null | false

  isVisible?: boolean
}

export type { IRevealProps }
