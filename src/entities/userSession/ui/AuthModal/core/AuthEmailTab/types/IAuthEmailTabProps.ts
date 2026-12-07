import { TAuthModalStep } from '../../../types/TAuthModalStep'

interface IAuthEmailTabProps {
  setCurrentStep: (step: TAuthModalStep) => void

  onSuccess?: () => void
}

export type { IAuthEmailTabProps }
