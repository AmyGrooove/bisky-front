import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePatchPasswordReset } from '@entities/user/api/usePatchPasswordReset'
import { isString } from '@shared/functions/checks/isString'
import { ApiError } from '@shared/static/ApiError'
import { showToast } from '@shared/ui/Toast'

import type { TAuthModalInput } from '../../../types/TAuthModalInput'
import type { IAuthNewPasswordTabProps } from '../types/IAuthNewPasswordTabProps'

const useAuthNewPasswordTab = (props: IAuthNewPasswordTabProps) => {
  const { setCurrentStep } = props

  const text = useEntitiesText()

  const { mutateAsync } = usePatchPasswordReset()
  const {
    clearErrors,
    control,
    handleSubmit,
    resetField,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useFormContext<TAuthModalInput<'newPassword'>>()

  const errorMessages = [errors.root?.request?.message].filter(isString)

  const handleReset = handleSubmit(async ({ email, code, newPassword }) => {
    try {
      await mutateAsync({ email, code, newPassword })
    } catch (error) {
      const messages = text.authModal.errors

      if (
        error instanceof ApiError &&
        error.code === 'PASSWORD_RESET_CODE_INVALID'
      ) {
        resetField('newPassword')
        resetField('confirmPassword')
        resetField('code')
        setError('code', { message: messages.resetCode })
        setCurrentStep('resetCode')
        return
      }

      const message =
        error instanceof ApiError && error.status === 429
          ? messages.rateLimit
          : messages.request

      setError('root.request', { message })
      return
    }

    resetField('newPassword')
    resetField('confirmPassword')
    resetField('code')
    resetField('email')
    showToast({ title: text.authModal.messages.passwordReset, type: 'success' })
    setCurrentStep('password')
  })

  const handleBack = () => {
    if (isSubmitting) {
      return
    }

    resetField('newPassword')
    resetField('confirmPassword')
    clearErrors()
    setCurrentStep('resetCode')
  }

  useEffect(() => {
    setFocus('newPassword')
  }, [setFocus])

  return { control, errorMessages, handleBack, handleReset, isSubmitting, text }
}

export { useAuthNewPasswordTab }
