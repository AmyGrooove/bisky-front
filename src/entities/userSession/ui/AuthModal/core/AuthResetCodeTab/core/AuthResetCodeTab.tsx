import { Controller } from 'react-hook-form'

import { OtpInput } from '@shared/ui/OtpInput'

import { AuthTab } from '../../AuthTab'
import type { IAuthResetCodeTabProps } from '../types/IAuthResetCodeTabProps'
import { useAuthResetCodeTab } from './useAuthResetCodeTab'

const AuthResetCodeTab = (props: IAuthResetCodeTabProps) => {
  const { control, errorMessages, handleBack, handleVerify, text } =
    useAuthResetCodeTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.verifyCode}
      onBack={handleBack}
      onSubmit={handleVerify}
      errors={errorMessages}
    >
      <Controller
        control={control}
        name="code"
        render={({ field }) => (
          <OtpInput
            onChange={field.onChange}
            ref={field.ref}
            value={field.value}
          />
        )}
      />
    </AuthTab>
  )
}

export { AuthResetCodeTab }
