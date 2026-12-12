import { useCallback, useRef, useState } from 'react'
import { useUnit } from 'effector-react'
import { isNil } from '@shared/functions/checks/isNil'
import { useViewportType } from '@shared/hooks/useViewportType'
import type { TViewportType } from '@shared/hooks/useViewportType'
import { clearDialog, closeDialog, $dialog } from '../stores/dialogStore'

const useDialog = () => {
  const { autoDialogFocusId, content, isOpen, title } = useUnit($dialog)

  const viewportType = useViewportType()
  const [dialogViewportType, setDialogViewportType] = useState<TViewportType>()
  const popupRef = useRef<HTMLDivElement>(null)

  const isMobile = (dialogViewportType ?? viewportType) === 'mobile'
  const isContentMounted = isOpen || !isNil(content)

  if (isOpen && isNil(dialogViewportType)) {
    setDialogViewportType(viewportType)
  }

  const initialFocus = (): HTMLElement | false => {
    const popup = popupRef.current

    if (isNil(popup) || isNil(autoDialogFocusId)) {
      return false
    }

    const container = popup.querySelector(
      `[data-auto-dialog-focus-id="${CSS.escape(autoDialogFocusId)}"]`,
    )

    return (
      container?.querySelector<HTMLElement>(
        'button:enabled, input:enabled:not([type="hidden"]), select:enabled, textarea:enabled, a[href], [tabindex]:not([tabindex^="-"]):not(:disabled)',
      ) ?? false
    )
  }

  const handleContentFrameRef = useCallback((frame: HTMLDivElement | null) => {
    const element = frame?.firstElementChild

    if (
      isNil(frame) ||
      !(element instanceof HTMLElement) ||
      isNil(globalThis.MutationObserver) ||
      isNil(globalThis.ResizeObserver) ||
      isNil(frame.animate)
    ) {
      return
    }

    let contentRoot = element.firstElementChild
    let contentHeight = element.offsetHeight
    let resizeAnimation: Animation | undefined

    const resizeObserver = new globalThis.ResizeObserver(([entry]) => {
      const nextHeight = Math.round(entry.borderBoxSize[0].blockSize)

      if (nextHeight !== contentHeight) {
        resizeAnimation?.cancel()
        resizeAnimation = undefined
        contentHeight = nextHeight
      }
    })

    const mutationObserver = new globalThis.MutationObserver(() => {
      const nextRoot = element.firstElementChild
      const isRootReplaced =
        !isNil(contentRoot) && !isNil(nextRoot) && contentRoot !== nextRoot
      contentRoot = nextRoot

      if (!isRootReplaced) {
        return
      }

      const startHeight =
        resizeAnimation?.playState === 'running'
          ? frame.offsetHeight
          : contentHeight
      contentHeight = element.offsetHeight
      resizeAnimation?.cancel()

      if (startHeight !== contentHeight) {
        resizeAnimation = frame.animate(
          { blockSize: [`${startHeight}px`, `${contentHeight}px`] },
          { duration: 140, easing: 'ease-in-out' },
        )
      }
    })

    resizeObserver.observe(element, { box: 'border-box' })
    mutationObserver.observe(element, { childList: true })

    return () => {
      mutationObserver.disconnect()
      resizeObserver.disconnect()
      resizeAnimation?.cancel()
    }
  }, [])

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
    isContentMounted,
    isMobile,
    isOpen,
    popupRef,
    title,
    handleContentFrameRef,
    handleOpenChange,
    handleOpenChangeComplete,
  }
}

export { useDialog }
