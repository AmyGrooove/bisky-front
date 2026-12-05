import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const useDialogMobile = (props: IDialogViewProps) => {
  const {
    content,
    isOpen,
    isTitleHidden = false,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = props

  return {
    content,
    isOpen,
    isTitleHidden,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
  }
}

export { useDialogMobile }
