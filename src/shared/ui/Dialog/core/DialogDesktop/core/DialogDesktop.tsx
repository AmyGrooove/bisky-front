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
    isOpen,
    isTitleHidden,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
    text,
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
            className={cn(st.root, {
              [st.root_compact]: variant === 'compact',
            })}
          >
            <header
              className={cn(st.header, {
                [st.header_hidden]: isTitleHidden || isNil(title),
              })}
            >
              {!isNil(title) && (
                <Text
                  className={isTitleHidden ? st.titleHidden : undefined}
                  maxLines={2}
                  fontSize={20}
                  render={<DialogPrimitive.Title />}
                  weight={700}
                >
                  {title}
                </Text>
              )}
              <DialogPrimitive.Close
                render={
                  <button className={st.closeButton}>
                    <Icon name="x" size={40} />
                    <Text className={st.closeLabel} render={<span />}>
                      {text.common.close}
                    </Text>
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
