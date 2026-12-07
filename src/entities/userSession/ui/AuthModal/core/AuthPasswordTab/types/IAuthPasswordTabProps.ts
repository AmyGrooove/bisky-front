import { TAuthModalStep } from '../../../types/TAuthModalStep'

interface IAuthPasswordTabProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthPasswordTabProps }
