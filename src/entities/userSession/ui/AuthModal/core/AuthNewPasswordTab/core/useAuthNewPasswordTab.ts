import { useLayoutEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePatchPasswordReset } from '@entities/user/api/usePatchPasswordReset'
import { isString } from '@shared/functions/checks/isString'
import { ApiError } from '@shared/static/ApiError'
import type { IInputGroupProps } from '@shared/ui/Input'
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

  const { field: newPassword } = useController({ control, name: 'newPassword' })
  const { field: confirmPassword } = useController({
    control,
    name: 'confirmPassword',
  })

  const errorMessages = [
    errors.email?.message,
    errors.code?.message,
    errors.newPassword?.message,
    errors.confirmPassword?.message,
    errors.root?.request?.message,
  ].filter(isString)

  const inputs: IInputGroupProps['inputs'] = [
    {
      ...newPassword,
      autoComplete: 'new-password',
      isPlaceholderVisibleOnFocus: true,
      placeholder: text.authModal.fields.newPassword,
      type: 'password',
    },
    {
      ...confirmPassword,
      autoComplete: 'new-password',
      isPlaceholderVisibleOnFocus: true,
      placeholder: text.authModal.fields.confirmPassword,
      type: 'password',
    },
  ]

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

  useLayoutEffect(() => {
    setFocus('newPassword')
  }, [setFocus])

  return { errorMessages, handleBack, handleReset, inputs, isSubmitting, text }
}

export { useAuthNewPasswordTab }
