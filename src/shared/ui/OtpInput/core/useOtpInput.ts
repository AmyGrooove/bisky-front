import { OTP_LENGTH } from '../static/OTP_LENGTH'
import type { ClipboardEvent } from 'react'
import type { IOtpInputProps } from '../types/IOtpInputProps'

const useOtpInput = (props: IOtpInputProps) => {
  const { className, isDisabled = false, onChange, ref, value } = props

  const slotIndexes = Array.from({ length: OTP_LENGTH }, (_, index) => index)

  const handleChange = (nextValue: string) => {
    onChange(nextValue)
  }

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (event.defaultPrevented || isDisabled) {
      return
    }

    const code = event.clipboardData.getData('text/plain').replace(/\s/g, '')

    if (code.length === OTP_LENGTH && /^\d+$/.test(code)) {
      event.preventDefault()

      if (code !== value) {
        handleChange(code)
      }
    }
  }

  return {
    className,
    handleChange,
    handlePaste,
    isDisabled,
    ref,
    slotIndexes,
    value,
  }
}

export { useOtpInput }
