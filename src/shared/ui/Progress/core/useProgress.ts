import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { IProgressProps } from '../types/IProgressProps'

const useProgress = (props: IProgressProps) => {
  const {
    className,
    errorText,
    hintText,
    label,
    max = 100,
    ref,
    value = null,
  } = props

  const normalizedMax = Number.isFinite(max) && max > 0 ? max : 100
  const normalizedValue = isNil(value)
    ? null
    : Number.isFinite(value)
      ? Math.min(Math.max(value, 0), normalizedMax)
      : 0
  const isError = !isNil(errorText) && !isEmptyString(errorText)
  const message = isError ? errorText : hintText
  const isMessageVisible = !isNil(message) && !isEmptyString(message)

  return {
    className,
    isError,
    isMessageVisible,
    label,
    max: normalizedMax,
    message,
    ref,
    value: normalizedValue,
  }
}

export { useProgress }
