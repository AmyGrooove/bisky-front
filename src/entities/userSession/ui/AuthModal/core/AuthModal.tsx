import { isNil } from '@shared/functions/checks/isNil'
import { Button } from '@shared/ui/Button'
import { Input } from '@shared/ui/Input'
import { Text } from '@shared/ui/Text'

import { useAuthModal } from './useAuthModal'
import st from './AuthModal.module.scss'
import type { IAuthModalProps } from '../types/IAuthModalProps'

const AuthModal = (props: IAuthModalProps) => {
  const {
    actions,
    error,
    fields,
    handleAccessCodeStep,
    handlePasswordStep,
    handleRecoverStep,
    handleResend,
    handleSubmit,
    isConfirmStep,
    isPasswordStep,
    isResendCoolingDown,
    isResendDisabled,
    isResendLoading,
    isSubmitLoading,
    isSubmitting,
    message,
    messages,
    submitLabel,
  } = useAuthModal(props)

  return (
    <form className={st.root} onSubmit={handleSubmit}>
      {!isNil(message) && (
        <Text className={st.message} render={<output />}>
          {message}
        </Text>
      )}
      {fields.map(({ name, ...field }) => (
        <Input key={name} {...field} isDisabled={isSubmitting} />
      ))}
      {!isNil(error) && (
        <Text className={st.error} render={<p role="alert" />}>
          {error}
        </Text>
      )}
      <Button
        isDisabled={isSubmitting}
        isLoading={isSubmitLoading}
        type="submit"
        variant="primary"
      >
        <Text render={<span />}>{submitLabel}</Text>
      </Button>
      {isConfirmStep && (
        <>
          <Button
            isDisabled={isResendDisabled}
            isLoading={isResendLoading}
            onClick={handleResend}
            variant="secondary"
          >
            <Text render={<span />}>{actions.resendCode}</Text>
          </Button>
          {isResendCoolingDown && (
            <Text fontSize={12} render={<p />}>
              {messages.resend}
            </Text>
          )}
          <Button
            isDisabled={isSubmitting}
            onClick={handleRecoverStep}
            variant="ghost"
          >
            <Text render={<span />}>{actions.changeEmail}</Text>
          </Button>
        </>
      )}
      {isPasswordStep ? (
        <>
          <Button
            isDisabled={isSubmitting}
            onClick={handleAccessCodeStep}
            variant="secondary"
          >
            <Text render={<span />}>{actions.signInWithCode}</Text>
          </Button>
          <Button
            isDisabled={isSubmitting}
            onClick={handleRecoverStep}
            variant="ghost"
          >
            <Text render={<span />}>{actions.forgotPassword}</Text>
          </Button>
        </>
      ) : (
        <Button
          isDisabled={isSubmitting}
          onClick={handlePasswordStep}
          variant="ghost"
        >
          <Text render={<span />}>{actions.signInWithPassword}</Text>
        </Button>
      )}
    </form>
  )
}

export { AuthModal }
