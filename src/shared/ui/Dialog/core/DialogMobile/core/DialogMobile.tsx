import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { cn } from '@shared/functions/utility/cn'
import { isNil } from '@shared/functions/checks/isNil'
import { Text } from '@shared/ui/Text'
import { useDialogMobile } from './useDialogMobile'
import st from './DialogMobile.module.scss'
import type { IDialogViewProps } from '../../../types/IDialogViewProps'

const DialogMobile = (props: IDialogViewProps) => {
  const {
    content,
    isOpen,
    isTitleHidden,
    variant,
    title,
    onOpenChange,
    onOpenChangeComplete,
  } = useDialogMobile(props)

  return (
    <DrawerPrimitive.Root
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
      open={isOpen}
      swipeDirection="down"
    >
      <DrawerPrimitive.Portal keepMounted>
        <DrawerPrimitive.Backdrop className={st.backdrop} />
        <DrawerPrimitive.Viewport className={st.viewport}>
          <DrawerPrimitive.Popup
            className={cn(st.root, {
              [st.root_compact]: variant === 'compact',
            })}
          >
            <span className={st.dragHandle} />
            {!isNil(title) && (
              <header
                className={cn(st.header, { [st.header_hidden]: isTitleHidden })}
              >
                <Text
                  className={isTitleHidden ? st.titleHidden : undefined}
                  fontSize={20}
                  render={<DrawerPrimitive.Title />}
                  weight={700}
                  maxLines={2}
                >
                  {title}
                </Text>
              </header>
            )}
            <DrawerPrimitive.Content className={st.content} tabIndex={-1}>
              {content}
            </DrawerPrimitive.Content>
          </DrawerPrimitive.Popup>
        </DrawerPrimitive.Viewport>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.Root>
  )
}

export { DialogMobile }
