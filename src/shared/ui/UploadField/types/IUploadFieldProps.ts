import type { ComponentProps } from 'react'

interface IUploadFieldProps {
  onChange: (file: File) => void

  accept?: ComponentProps<'input'>['accept']
  className?: string
  isDisabled?: boolean
  variant?: 'big' | 'small' | 'mini'
}

export type { IUploadFieldProps }
