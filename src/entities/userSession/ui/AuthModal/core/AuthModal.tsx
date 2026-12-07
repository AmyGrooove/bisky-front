import { FormProvider } from 'react-hook-form'

import type { IAuthModalProps } from '../types/IAuthModalProps'
import { AuthEmailTab } from './AuthEmailTab'
import { AuthNewPasswordTab } from './AuthNewPasswordTab'
import { AuthPasswordTab } from './AuthPasswordTab'
import { AuthResetCodeTab } from './AuthResetCodeTab'
import { AuthStartTab } from './AuthStartTab'
import { useAuthModal } from './useAuthModal'

const AuthModal = (props: IAuthModalProps) => {
  const { authForm, setCurrentStep, onSuccess, currentStep } =
    useAuthModal(props)

  return (
    <FormProvider {...authForm}>
      {currentStep === 'start' && (
        <AuthStartTab setCurrentStep={setCurrentStep} />
      )}

      {currentStep === 'password' && (
        <AuthPasswordTab
          setCurrentStep={setCurrentStep}
          onSuccess={onSuccess}
        />
      )}

      {currentStep === 'email' && (
        <AuthEmailTab setCurrentStep={setCurrentStep} />
      )}

      {currentStep === 'resetCode' && (
        <AuthResetCodeTab setCurrentStep={setCurrentStep} />
      )}

      {currentStep === 'newPassword' && (
        <AuthNewPasswordTab setCurrentStep={setCurrentStep} />
      )}
    </FormProvider>
  )
}

export { AuthModal }
