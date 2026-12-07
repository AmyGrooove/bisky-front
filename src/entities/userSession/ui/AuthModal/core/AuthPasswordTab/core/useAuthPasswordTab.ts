import { useLayoutEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePostLoginPassword } from '@entities/userSession/api/usePostLoginPassword'
import { isString } from '@shared/functions/checks/isString'
import { ApiError } from '@shared/static/ApiError'
import type { IInputGroupProps } from '@shared/ui/Input'

import type { TAuthModalInput } from '../../../types/TAuthModalInput'
import type { IAuthPasswordTabProps } from '../types/IAuthPasswordTabProps'

const useAuthPasswordTab = (props: IAuthPasswordTabProps) => {
  const { setCurrentStep, onSuccess } = props

  const text = useEntitiesText()

  const { mutateAsync } = usePostLoginPassword()

  const {
    clearErrors,
    control,
    handleSubmit,
    resetField,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useFormContext<TAuthModalInput<'password'>>()

  const { field: username } = useController({ control, name: 'username' })
  const { field: password } = useController({ control, name: 'password' })

  const errorMessages = [
    errors.username?.message,
    errors.password?.message,
    errors.root?.request?.message,
  ].filter(isString)

  useLayoutEffect(() => {
    setFocus('password')
  }, [setFocus])

  const handleFieldChange = (
    value: string,
    onChange: (value: string) => void,
  ) => {
    clearErrors('root.request')
    onChange(value)
  }

  const handleLogin = handleSubmit(async (credentials) => {
    try {
      await mutateAsync(credentials)
    } catch (error) {
      const messages = text.authModal.errors
      const status = error instanceof ApiError ? error.status : undefined

      const message =
        status === 401
          ? messages.loginPassword
          : status === 429
            ? messages.rateLimit
            : messages.request

      setError('root.request', { message })
      return
    }

    onSuccess?.()
  })

  const leaveStep = (step: 'start' | 'email') => {
    if (isSubmitting) {
      return
    }

    resetField('password')
    clearErrors()
    setCurrentStep(step)
  }

  const handleBack = () => leaveStep('start')
  const handleEmail = () => leaveStep('email')

  const inputs: IInputGroupProps['inputs'] = [
    {
      ...username,
      autoComplete: 'username',
      isPlaceholderVisibleOnFocus: true,
      onChange: (value) => handleFieldChange(value, username.onChange),
      placeholder: text.authModal.fields.username,
    },
    {
      ...password,
      autoComplete: 'current-password',
      isPlaceholderVisibleOnFocus: true,
      onChange: (value) => handleFieldChange(value, password.onChange),
      placeholder: text.authModal.fields.password,
      type: 'password',
    },
  ]

  return {
    errorMessages,
    handleBack,
    handleEmail,
    handleLogin,
    inputs,
    isSubmitting,
    text,
  }
}

export { useAuthPasswordTab }
