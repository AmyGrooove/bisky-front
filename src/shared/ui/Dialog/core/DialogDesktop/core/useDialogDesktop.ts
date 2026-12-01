import { useSharedText } from '@shared/hooks/useSharedText'
import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const useDialogDesktop = (props: IDialogViewProps) => {
  const {
    content,
    isOpen,
    isTitleHidden = false,
    size,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = props

  const text = useSharedText()

  return {
    content,
    isOpen,
    isTitleHidden,
    size,
    title,
    onOpenChange,
    onOpenChangeComplete,
    text,
  }
}

export { useDialogDesktop }
