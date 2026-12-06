import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import type { z } from 'zod'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'

import { getAuthModalSchema } from '../schemas/getAuthModalSchema'
import type { IAuthModalProps } from '../types/IAuthModalProps'
import type { TAuthModalInput } from '../types/TAuthModalInput'
import type { TAuthModalStep } from '../types/TAuthModalStep'

const useAuthModal = (props: IAuthModalProps) => {
  const { onSuccess } = props

  const text = useEntitiesText()

  const [currentStep, setCurrentStep] = useState<TAuthModalStep>('start')

  const authSchema = getAuthModalSchema(currentStep, text.authModal.errors)

  const authForm = useForm<
    TAuthModalInput,
    unknown,
    z.output<typeof authSchema>
  >({
    resolver: zodResolver(authSchema),
    mode: 'onSubmit',
    reValidateMode: 'onSubmit',
    defaultValues: {
      username: '',
      password: '',
      email: '',
      code: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  return {
    authForm,
    setCurrentStep,
    onSuccess,
    currentStep,
  }
}

export { useAuthModal }
