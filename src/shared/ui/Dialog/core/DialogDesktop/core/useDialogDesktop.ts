import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const useDialogDesktop = (props: IDialogViewProps) => {
  const {
    content,
    initialFocus,
    isOpen,
    popupRef,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = props

  return {
    content,
    initialFocus,
    isOpen,
    popupRef,
    title,
    onOpenChange,
    onOpenChangeComplete,
  }
}

export { useDialogDesktop }
