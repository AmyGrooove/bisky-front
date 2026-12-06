import { isNil } from '@shared/functions/checks/isNil'
import type { IInputProps } from '../types/IInputProps'

const useInput = (props: IInputProps) => {
  const {
    autoComplete,
    className,
    errorText,
    hintText,
    icon,
    isDisabled = false,
    isLabelVisuallyHidden = false,
    isPlaceholderVisibleOnFocus = false,
    label,
    name,
    onBlur,
    onChange,
    onFocus,
    placeholder,
    ref,
    type = 'text',
    value,
  } = props

  const isError = !isNil(errorText)
  const messageText = errorText ?? hintText

  const handleChange = (nextValue: string) => {
    onChange(nextValue)
  }

  return {
    autoComplete,
    className,
    handleChange,
    icon,
    isDisabled,
    isError,
    isLabelVisuallyHidden,
    isPlaceholderVisibleOnFocus,
    label,
    messageText,
    name,
    onBlur,
    onFocus,
    placeholder,
    ref,
    type,
    value,
  }
}

export { useInput }
