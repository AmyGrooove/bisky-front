import { useEffect } from 'react'
import { useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isString } from '@shared/functions/checks/isString'

import type { TAuthModalInput } from '../../../types/TAuthModalInput'
import type { IAuthResetCodeTabProps } from '../types/IAuthResetCodeTabProps'

const useAuthResetCodeTab = (props: IAuthResetCodeTabProps) => {
  const { setCurrentStep } = props

  const text = useEntitiesText()

  const {
    control,
    handleSubmit,
    resetField,
    setFocus,
    formState: { errors },
  } = useFormContext<TAuthModalInput<'resetCode'>>()

  const errorMessages = [errors.code?.message].filter(isString)
  const handleVerify = handleSubmit(() => setCurrentStep('newPassword'))

  const handleBack = () => {
    resetField('code')
    setCurrentStep('email')
  }

  useEffect(() => {
    setFocus('code')
  }, [setFocus])

  return { control, errorMessages, handleBack, handleVerify, text }
}

export { useAuthResetCodeTab }
