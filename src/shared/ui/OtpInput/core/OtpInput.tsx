import { OTPField as OtpFieldPrimitive } from '@base-ui/react/otp-field'
import { cn } from '@shared/functions/utility/cn'
import { useOtpInput } from './useOtpInput'
import st from './OtpInput.module.scss'
import type { IOtpInputProps } from '../types/IOtpInputProps'

const OtpInput = (props: IOtpInputProps) => {
  const {
    className,
    handleChange,
    handlePaste,
    isDisabled,
    ref,
    slotIndexes,
    value,
  } = useOtpInput(props)

  return (
    <OtpFieldPrimitive.Root
      className={cn(st.root, className)}
      disabled={isDisabled}
      length={slotIndexes.length}
      onValueChange={handleChange}
      validationType="numeric"
      value={value}
    >
      {slotIndexes.map((index) => (
        <OtpFieldPrimitive.Input
          className={st.input}
          key={index}
          onPasteCapture={index === 0 ? undefined : handlePaste}
          ref={index === 0 ? ref : undefined}
        />
      ))}
    </OtpFieldPrimitive.Root>
  )
}

export { OtpInput }
