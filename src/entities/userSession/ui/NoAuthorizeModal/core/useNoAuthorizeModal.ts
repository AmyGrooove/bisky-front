import { useEffect, useRef } from 'react'

import { ENTITIES_DICTIONARY } from '@entities/shared/static/ENTITIES_DICTIONARY'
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

  const { actions, messages } = ENTITIES_DICTIONARY.noAuthorizeModal
  const { fields } = ENTITIES_DICTIONARY.authModal
  const isRateLimited = error instanceof ApiError && error.status === 429
  const registrationError = isRateLimited
    ? ENTITIES_DICTIONARY.authModal.errors.rateLimit
    : messages.registrationError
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
    actions,
    continueButtonRef,
    errorMessage,
    fields,
    handleContinue,
    handleOpenAuth,
    handleRegister,
    isPending,
    messages,
    registration,
  }
}

export { useNoAuthorizeModal }
