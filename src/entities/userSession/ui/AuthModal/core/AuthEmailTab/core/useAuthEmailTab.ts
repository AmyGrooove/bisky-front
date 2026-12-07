import { useLayoutEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePostPasswordReset } from '@entities/user/api/usePostPasswordReset'
import { isArray } from '@shared/functions/checks/isArray'
import { isString } from '@shared/functions/checks/isString'
import { ApiError } from '@shared/static/ApiError'
import { showToast } from '@shared/ui/Toast'

import type { TAuthModalInput } from '../../../types/TAuthModalInput'
import type { IAuthEmailTabProps } from '../types/IAuthEmailTabProps'

const useAuthEmailTab = (props: IAuthEmailTabProps) => {
  const { setCurrentStep } = props

  const text = useEntitiesText()

  const { mutateAsync } = usePostPasswordReset()

  const {
    clearErrors,
    control,
    handleSubmit,
    setError,
    setFocus,
    setValue,
    formState: { errors, isSubmitting },
  } = useFormContext<TAuthModalInput<'email'>>()

  const { field: emailField } = useController({ control, name: 'email' })

  const errorMessages = [
    errors.email?.message,
    errors.root?.request?.message,
  ].filter(isString)

  const handleEmailChange = (value: string) => {
    clearErrors('root.request')
    emailField.onChange(value)
  }

  const handleRequestReset = handleSubmit(async ({ email }) => {
    try {
      await mutateAsync({ email })
    } catch (error) {
      const messages = text.authModal.errors

      if (
        error instanceof ApiError &&
        error.code === 'BAD_REQUEST' &&
        isArray(error.details?.errors)
      ) {
        setError('email', { message: messages.email })
        return
      }

      const message =
        error instanceof ApiError && error.status === 429
          ? messages.rateLimit
          : messages.request

      setError('root.request', { message })
      return
    }

    setValue('email', email)

    showToast({ title: text.authModal.messages.confirmation, type: 'success' })
    setCurrentStep('resetCode')
  })

  const handleBack = () => {
    if (isSubmitting) {
      return
    }

    clearErrors()
    setCurrentStep('password')
  }

  useLayoutEffect(() => {
    setFocus('email')
  }, [setFocus])

  return {
    emailField,
    errorMessages,
    handleBack,
    handleEmailChange,
    handleRequestReset,
    isSubmitting,
    text,
  }
}

export { useAuthEmailTab }
