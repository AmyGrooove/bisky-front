import type { Ref } from 'react'

interface IOtpInputProps {
  onChange: (value: string) => void
  value: string

  className?: string
  isDisabled?: boolean
  ref?: Ref<HTMLInputElement>
}

export type { IOtpInputProps }
