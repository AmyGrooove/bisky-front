import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePatchPasswordReset } from '@entities/user/api/usePatchPasswordReset'
import { usePostPasswordReset } from '@entities/user/api/usePostPasswordReset'
import { usePostLoginCode } from '@entities/userSession/api/usePostLoginCode'
import { usePostLoginPassword } from '@entities/userSession/api/usePostLoginPassword'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'

import type { IAuthModalFields } from '../types/IAuthModalFields'
import type { IAuthModalProps } from '../types/IAuthModalProps'
import type { TAuthModalStep } from '../types/TAuthModalStep'

const useAuthModal = (props: IAuthModalProps) => {
  const { onSuccess } = props

  const [step, setStep] = useState<TAuthModalStep>('password')
  const [values, setValues] = useState<IAuthModalFields>({
    username: '',
    password: '',
    accessCode: '',
    email: '',
    code: '',
    newPassword: '',
  })
  const [error, setError] = useState<string>()
  const [isPasswordReset, setIsPasswordReset] = useState(false)
  const [resendUntil, setResendUntil] = useState<number>()
  const [requestedEmail, setRequestedEmail] = useState<string>()
  const firstInputRef = useRef<HTMLElement>(null)

  const loginPassword = usePostLoginPassword()
  const loginCode = usePostLoginCode()
  const requestReset = usePostPasswordReset()
  const confirmReset = usePatchPasswordReset()

  const text = useEntitiesText()
  const { username, password, accessCode, email, code, newPassword } = values
  const normalizedUsername = username.trim().toLowerCase()
  const normalizedAccessCode = accessCode.trim()
  const normalizedEmail = email.trim().toLowerCase()
  const normalizedCode = code.trim()

  const isSubmitting =
    loginPassword.isPending ||
    loginCode.isPending ||
    requestReset.isPending ||
    confirmReset.isPending
  const isResendCoolingDown = !isNil(resendUntil)
  const isResendDisabled = isSubmitting || isResendCoolingDown

  const steps: Record<
    TAuthModalStep,
    {
      fieldNames: readonly (keyof IAuthModalFields)[]
      submitLabel: string
      message?: string
    }
  > = {
    password: {
      fieldNames: ['username', 'password'],
      submitLabel: text.authModal.actions.signIn,
      message: isPasswordReset
        ? text.authModal.messages.passwordReset
        : undefined,
    },
    accessCode: {
      fieldNames: ['accessCode'],
      submitLabel: text.authModal.actions.signIn,
      message: text.authModal.messages.accessCode,
    },
    recover: {
      fieldNames: ['email'],
      submitLabel: text.authModal.actions.sendCode,
      message: text.authModal.messages.recover,
    },
    confirm: {
      fieldNames: ['code', 'newPassword'],
      submitLabel: text.authModal.actions.resetPassword,
      message: text.authModal.messages.confirmation,
    },
  }
  const { fieldNames, message, submitLabel } = steps[step]

  const isPasswordStep = step === 'password'
  const isConfirmStep = step === 'confirm'
  const isSubmitLoading =
    isSubmitting && !(isConfirmStep && requestReset.isPending)
  const isResendLoading = isConfirmStep && requestReset.isPending

  const handleChange = (field: keyof IAuthModalFields, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }))
    setError(undefined)
  }

  const handleStepChange = (nextStep: TAuthModalStep) => {
    setStep(nextStep)
    setError(undefined)
    setIsPasswordReset(false)
    setValues((previous) => ({
      ...previous,
      password: '',
      accessCode: '',
      code: '',
      newPassword: '',
    }))
  }

  const handlePasswordStep = () => handleStepChange('password')
  const handleAccessCodeStep = () => handleStepChange('accessCode')
  const handleRecoverStep = () => handleStepChange('recover')

  const fields = fieldNames.map((name, index) => {
    const isSecret =
      name === 'password' || name === 'newPassword' || name === 'accessCode'

    return {
      name,
      label: text.authModal.fields[name],
      value: values[name],
      type: isSecret ? ('password' as const) : ('text' as const),
      ref: index === 0 ? firstInputRef : undefined,
      onChange: (value: string) => handleChange(name, value),
    }
  })

  const handleRequestError = (
    requestError: Error,
    rejected?: { status: number; message: string },
  ) => {
    if (requestError instanceof ApiError) {
      if (requestError.status === 429) {
        setError(text.authModal.errors.rateLimit)
        return
      }

      if (rejected?.status === requestError.status) {
        setError(rejected.message)
        return
      }
    }

    setError(text.authModal.errors.request)
  }

  const handleRequestCode = () => {
    setError(undefined)

    if (isResendCoolingDown && normalizedEmail === requestedEmail) {
      setStep('confirm')
      return
    }

    requestReset.mutate(
      { email: normalizedEmail },
      {
        onError: (requestError) =>
          handleRequestError(requestError, {
            status: 400,
            message: text.authModal.errors.email,
          }),
        onSuccess: () => {
          setRequestedEmail(normalizedEmail)
          setResendUntil(Date.now() + 60_000)
          setValues((previous) => ({ ...previous, code: '' }))
          setStep('confirm')
        },
      },
    )
  }

  const handleResend = () => {
    if (!isResendDisabled) {
      handleRequestCode()
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isSubmitting) {
      return
    }

    const isValidPassword = (value: string) => {
      return (
        [...value].length >= 8 && new TextEncoder().encode(value).length <= 72
      )
    }

    setError(undefined)

    switch (step) {
      case 'password':
        if (!/^[a-z0-9_]+$/.test(normalizedUsername)) {
          setError(text.authModal.errors.username)
          return
        }

        if (!isValidPassword(password)) {
          setError(text.authModal.errors.password)
          return
        }

        loginPassword.mutate(
          { username: normalizedUsername, password },
          {
            onError: (requestError) =>
              handleRequestError(requestError, {
                status: 401,
                message: text.authModal.errors.loginPassword,
              }),
            onSuccess,
          },
        )
        return
      case 'accessCode':
        if (!/^[A-Za-z0-9_-]{32}$/.test(normalizedAccessCode)) {
          setError(text.authModal.errors.accessCode)
          return
        }

        loginCode.mutate(
          { accessCode: normalizedAccessCode },
          {
            onError: (requestError) =>
              handleRequestError(requestError, {
                status: 401,
                message: text.authModal.errors.loginCode,
              }),
            onSuccess,
          },
        )
        return
      case 'recover':
        if (
          normalizedEmail.length > 254 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
        ) {
          setError(text.authModal.errors.email)
          return
        }

        handleRequestCode()
        return
      case 'confirm':
        if (!/^\d{6}$/.test(normalizedCode)) {
          setError(text.authModal.errors.code)
          return
        }

        if (!isValidPassword(newPassword)) {
          setError(text.authModal.errors.password)
          return
        }

        confirmReset.mutate(
          { email: normalizedEmail, code: normalizedCode, newPassword },
          {
            onError: (requestError) =>
              handleRequestError(requestError, {
                status: 400,
                message: text.authModal.errors.resetCode,
              }),
            onSuccess: () => {
              handlePasswordStep()
              setIsPasswordReset(true)
              setValues((previous) => ({ ...previous, email: '' }))
            },
          },
        )
    }
  }

  useEffect(() => {
    firstInputRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (isNil(resendUntil)) {
      return
    }

    const timeout = window.setTimeout(
      () => {
        setResendUntil(undefined)
      },
      Math.max(0, resendUntil - Date.now()),
    )

    return () => window.clearTimeout(timeout)
  }, [resendUntil])

  return {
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
    submitLabel,
  }
}

export { useAuthModal }
