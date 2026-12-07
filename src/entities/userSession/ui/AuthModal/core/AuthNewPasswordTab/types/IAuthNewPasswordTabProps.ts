import { TAuthModalStep } from '../../../types/TAuthModalStep'

interface IAuthNewPasswordTabProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthNewPasswordTabProps }
