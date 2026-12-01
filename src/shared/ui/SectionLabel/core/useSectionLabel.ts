import { isNil } from '@shared/functions/checks/isNil'
import { useSharedText } from '@shared/hooks/useSharedText'
import { useRouter } from 'next/navigation'
import type { ISectionLabelProps } from '../types/ISectionLabelProps'

const useSectionLabel = (props: ISectionLabelProps) => {
  const { children, className, icon, items = [], onBack } = props
  const text = useSharedText()
  const router = useRouter()

  const handleBack = () => {
    if (!isNil(onBack)) {
      onBack()
      return
    }

    if (window.history.length > 1) {
      router.back()
      return
    }

    router.replace('/')
  }

  return { children, className, handleBack, icon, items, text }
}

export { useSectionLabel }
