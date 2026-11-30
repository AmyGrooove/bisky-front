import { useEffect, useRef } from 'react'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePostRegister } from '@entities/user/api/usePostRegister'
import { openAuthModal } from '@entities/userSession/ui/AuthModal'
import { isNil } from '@shared/functions/checks/isNil'
import { ApiError } from '@shared/static/ApiError'
import { closeDialog } from '@shared/ui/Dialog'

import type { TNoAuthorizeModalProps } from '../types/TNoAuthorizeModalProps'

const useNoAuthorizeModal = (props: TNoAuthorizeModalProps) => {
  const { onSuccess } = props

  const { data: registration, error, isPending, mutate } = usePostRegister()
  const continueButtonRef = useRef<HTMLElement>(null)

  const text = useEntitiesText()
  const isRateLimited = error instanceof ApiError && error.status === 429
  const registrationError = isRateLimited
    ? text.authModal.errors.rateLimit
    : text.noAuthorizeModal.messages.registrationError
  const errorMessage = isNil(error) ? undefined : registrationError

  const handleOpenAuth = () => {
    openAuthModal({ onSuccess })
  }

  const handleRegister = () => {
    mutate()
  }

  const handleContinue = () => {
    closeDialog()
    onSuccess?.()
  }

  useEffect(() => {
    if (!isNil(registration)) {
      continueButtonRef.current?.focus()
    }
  }, [registration])

  return {
    continueButtonRef,
    errorMessage,
    handleContinue,
    handleOpenAuth,
    handleRegister,
    isPending,
    registration,
  }
}

export { useNoAuthorizeModal }
