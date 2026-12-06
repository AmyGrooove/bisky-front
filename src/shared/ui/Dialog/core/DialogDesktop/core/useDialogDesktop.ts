import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const useDialogDesktop = (props: IDialogViewProps) => {
  const {
    content,
    isOpen,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = props

  return {
    content,
    isOpen,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
  }
}

export { useDialogDesktop }
