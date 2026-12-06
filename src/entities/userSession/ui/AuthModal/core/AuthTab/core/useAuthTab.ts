import type { SubmitEvent } from 'react'

import type { IAuthTabProps } from '../types/IAuthTabProps'

const useAuthTab = (props: IAuthTabProps) => {
  const {
    children,
    submitLabel,
    title,
    onSubmit,
    errors = [],
    footer,
    isBusy = false,
    isLoading = false,
    onBack,
  } = props

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    void onSubmit?.(event)
  }

  return {
    children,
    errors,
    footer,
    handleSubmit,
    isBusy,
    isLoading,
    onBack,
    submitLabel,
    title,
  }
}

export { useAuthTab }
