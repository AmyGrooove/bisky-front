import { TAuthModalStep } from '../../../types/TAuthModalStep'

interface IAuthStartTabProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthStartTabProps }
