import { useLayoutEffect, useRef, useState } from 'react'
import type { SubmitEvent } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { openSupportModal } from '@entities/shared/ui/SupportModal'
import { usePostRegister } from '@entities/user/api/usePostRegister'
import { usePostLoginCode } from '@entities/userSession/api/usePostLoginCode'
import { openAuthModal } from '@entities/userSession/ui/AuthModal'
import { ApiError } from '@shared/static/ApiError'

import type { INoAuthorizeModalProps } from '../types/INoAuthorizeModalProps'

const useNoAuthorizeModal = (props: INoAuthorizeModalProps) => {
  const { onSuccess } = props

  const text = useEntitiesText()
  const registration = usePostRegister()
  const login = usePostLoginCode()
  const [accessCode, setAccessCode] = useState('')
  const [isCodeInvalid, setIsCodeInvalid] = useState(false)
  const codeInputRef = useRef<HTMLElement>(null)

  const registeredAccessCode = registration.data?.accessCode
  const isRegistering = registration.isPending
  const isLoggingIn = login.isPending
  const isBusy = isRegistering || isLoggingIn
  const { rateLimit } = text.authModal.errors
  const registrationError = registration.isError
    ? registration.error instanceof ApiError &&
      registration.error.status === 429
      ? rateLimit
      : text.noAuthorizeModal.messages.registrationError
    : undefined

  let codeError: string | undefined
  if (isCodeInvalid) {
    codeError = text.noAuthorizeModal.errors.accessCode
  } else if (login.isError) {
    const status =
      login.error instanceof ApiError ? login.error.status : undefined
    codeError =
      status === 401
        ? text.noAuthorizeModal.errors.loginCode
        : status === 429
          ? rateLimit
          : text.authModal.errors.request
  }

  const registerAccount = () => {
    if (isBusy) {
      return
    }

    setIsCodeInvalid(false)
    login.reset()
    registration.mutate()
  }

  const updateAccessCode = (value: string) => {
    setAccessCode(value)
    setIsCodeInvalid(false)
    if (login.isError) {
      login.reset()
    }
  }

  const submitAccessCode = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (isBusy) {
      return
    }

    registration.reset()
    const code = accessCode.trim()
    if (!/^[A-Za-z0-9_-]{32}$/.test(code)) {
      setIsCodeInvalid(true)
      codeInputRef.current?.focus()
      return
    }

    setIsCodeInvalid(false)
    login.mutate({ accessCode: code }, { onSuccess })
  }

  const openPasswordSignIn = () => openAuthModal({ onSuccess })

  useLayoutEffect(() => {
    if (login.isError) {
      codeInputRef.current?.focus()
    }
  }, [login.isError])

  return {
    accessCode,
    codeError,
    codeInputRef,
    isBusy,
    isLoggingIn,
    isRegistering,
    onSuccess,
    openPasswordSignIn,
    openSupportModal,
    registerAccount,
    registeredAccessCode,
    registrationError,
    submitAccessCode,
    text,
    updateAccessCode,
  }
}

export { useNoAuthorizeModal }
