import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const useDialogMobile = (props: IDialogViewProps) => {
  const {
    content,
    isOpen,
    isTitleHidden = false,
    size,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = props

  return {
    content,
    isOpen,
    isTitleHidden,
    size,
    title,
    onOpenChange,
    onOpenChangeComplete,
  }
}

export { useDialogMobile }
