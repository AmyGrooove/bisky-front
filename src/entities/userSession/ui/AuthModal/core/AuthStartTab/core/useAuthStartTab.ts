import { useLayoutEffect } from 'react'
import { useController, useFormContext } from 'react-hook-form'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isString } from '@shared/functions/checks/isString'

import type { TAuthModalInput } from '../../../types/TAuthModalInput'
import type { IAuthStartTabProps } from '../types/IAuthStartTabProps'

const useAuthStartTab = (props: IAuthStartTabProps) => {
  const { setCurrentStep } = props

  const text = useEntitiesText()

  const {
    control,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useFormContext<TAuthModalInput<'start'>>()

  const { field: username } = useController({ control, name: 'username' })

  const errorMessages = [errors.username?.message].filter(isString)

  const goToPassword = handleSubmit(() => setCurrentStep('password'))

  useLayoutEffect(() => {
    setFocus('username')
  }, [setFocus])

  return {
    errorMessages,
    goToPassword,
    text,
    username,
  }
}

export { useAuthStartTab }
