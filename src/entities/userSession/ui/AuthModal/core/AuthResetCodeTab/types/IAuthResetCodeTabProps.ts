import { TAuthModalStep } from '../../../types/TAuthModalStep'

interface IAuthResetCodeTabProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthResetCodeTabProps }
