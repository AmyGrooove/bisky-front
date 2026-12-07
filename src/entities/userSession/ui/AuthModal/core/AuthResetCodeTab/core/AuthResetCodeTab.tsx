import { OtpInput } from '@shared/ui/OtpInput'

import { AuthTab } from '../../AuthTab'
import type { IAuthResetCodeTabProps } from '../types/IAuthResetCodeTabProps'
import { useAuthResetCodeTab } from './useAuthResetCodeTab'

const AuthResetCodeTab = (props: IAuthResetCodeTabProps) => {
  const {
    code,
    codeInputRef,
    errorMessages,
    handleBack,
    handleCodeChange,
    handleVerify,
    text,
  } = useAuthResetCodeTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.verifyCode}
      onBack={handleBack}
      onSubmit={handleVerify}
      errors={errorMessages}
    >
      <OtpInput onChange={handleCodeChange} ref={codeInputRef} value={code} />
    </AuthTab>
  )
}

export { AuthResetCodeTab }
