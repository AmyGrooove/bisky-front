import { useRef, useState } from 'react'
import { useUnit } from 'effector-react'
import { isNil } from '@shared/functions/checks/isNil'
import { useViewportType } from '@shared/hooks/useViewportType'
import type { TViewportType } from '@shared/hooks/useViewportType'
import { clearDialog, closeDialog, $dialog } from '../stores/dialogStore'

const useDialog = () => {
  const { content, initialFocusSelector, isOpen, title } = useUnit($dialog)

  const viewportType = useViewportType()
  const [dialogViewportType, setDialogViewportType] = useState<TViewportType>()
  const popupRef = useRef<HTMLDivElement>(null)

  const isMobile = (dialogViewportType ?? viewportType) === 'mobile'
  const initialFocus = isNil(initialFocusSelector)
    ? undefined
    : () =>
        popupRef.current?.querySelector<HTMLElement>(initialFocusSelector) ??
        null

  if (isOpen && isNil(dialogViewportType)) {
    setDialogViewportType(viewportType)
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      closeDialog()
    }
  }

  const handleOpenChangeComplete = (isNextOpen: boolean) => {
    if (!isNextOpen) {
      clearDialog()

      if (!isOpen) {
        setDialogViewportType(undefined)
      }
    }
  }

  return {
    content,
    initialFocus,
    isMobile,
    isOpen,
    popupRef,
    title,
    handleOpenChange,
    handleOpenChangeComplete,
  }
}

export { useDialog }
