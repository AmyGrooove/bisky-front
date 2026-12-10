import { useSharedText } from '@shared/hooks/useSharedText'
import { showToast } from '@shared/ui/Toast'
import type { ICopyTextProps } from '../types/ICopyTextProps'

const useCopyText = (props: ICopyTextProps) => {
  const { isIconVisible = true, value, variant } = props

  const text = useSharedText()

  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      showToast({ title: text.copyText.copyError, type: 'error' })
      return
    }

    showToast({ title: text.copyText.copied, type: 'success' })
  }

  const handleClick = () => {
    void copyValue()
  }

  return { handleClick, isIconVisible, value, variant }
}

export { useCopyText }
