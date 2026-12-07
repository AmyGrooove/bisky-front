import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Icon } from '@shared/ui/Icon'
import { cn } from '@shared/functions/utility/cn'
import { isNil } from '@shared/functions/checks/isNil'
import { Text } from '@shared/ui/Text'
import { useDialogDesktop } from './useDialogDesktop'
import st from './DialogDesktop.module.scss'
import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const DialogDesktop = (props: IDialogViewProps) => {
  const {
    content,
    initialFocus,
    isOpen,
    popupRef,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = useDialogDesktop(props)

  return (
    <DialogPrimitive.Root
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
      open={isOpen}
    >
      <DialogPrimitive.Portal keepMounted>
        <DialogPrimitive.Backdrop className={st.backdrop} />
        <DialogPrimitive.Viewport className={st.viewport}>
          <DialogPrimitive.Popup
            className={st.root}
            initialFocus={initialFocus}
            ref={popupRef}
          >
            <header
              className={cn(st.header, {
                [st.header_hidden]: isNil(title),
              })}
            >
              {!isNil(title) && (
                <Text
                  className={st.title}
                  maxLines={2}
                  render={<DialogPrimitive.Title />}
                >
                  {title}
                </Text>
              )}
              <DialogPrimitive.Close
                render={
                  <button className={st.closeButton}>
                    <Icon name="x" size={40} />
                  </button>
                }
              />
            </header>
            <div className={st.content} tabIndex={-1}>
              {content}
            </div>
          </DialogPrimitive.Popup>
        </DialogPrimitive.Viewport>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { DialogDesktop }
