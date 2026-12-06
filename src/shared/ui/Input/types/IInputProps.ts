import type { FocusEventHandler, Ref } from 'react'
import type { TIconName } from '@shared/ui/Icon'
import type { TInputType } from './TInputType'

interface IInputProps {
  onChange: (value: string) => void
  value: string

  autoComplete?: string
  className?: string
  errorText?: string
  hintText?: string
  icon?: TIconName
  isDisabled?: boolean
  isLabelVisuallyHidden?: boolean
  isPlaceholderVisibleOnFocus?: boolean
  label?: string
  name?: string
  onBlur?: FocusEventHandler<HTMLInputElement>
  onFocus?: FocusEventHandler<HTMLInputElement>
  placeholder?: string
  ref?: Ref<HTMLElement>
  type?: TInputType
}

export type { IInputProps }
