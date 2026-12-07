import { InputGroup } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthNewPasswordTabProps } from '../types/IAuthNewPasswordTabProps'
import { useAuthNewPasswordTab } from './useAuthNewPasswordTab'

const AuthNewPasswordTab = (props: IAuthNewPasswordTabProps) => {
  const { errorMessages, handleBack, handleReset, inputs, isSubmitting, text } =
    useAuthNewPasswordTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.resetPassword}
      onBack={handleBack}
      onSubmit={handleReset}
      errors={errorMessages}
      isLoading={isSubmitting}
    >
      <InputGroup inputs={inputs} />
    </AuthTab>
  )
}

export { AuthNewPasswordTab }
