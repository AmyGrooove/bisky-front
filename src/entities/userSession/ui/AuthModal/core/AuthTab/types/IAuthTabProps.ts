import type { ReactNode, SubmitEvent } from 'react'

interface IAuthTabProps {
  children: ReactNode

  className?: string
  title?: string
  submitLabel?: string
  onSubmit?: (event: SubmitEvent<HTMLFormElement>) => Promise<void>
  errors?: string[]
  footer?: ReactNode
  isBusy?: boolean
  isLoading?: boolean
  onBack?: () => void
}

export type { IAuthTabProps }
