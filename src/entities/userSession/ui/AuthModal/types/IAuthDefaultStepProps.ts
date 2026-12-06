import type { TAuthModalStep } from './TAuthModalStep'

interface IAuthDefaultStepProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthDefaultStepProps }
