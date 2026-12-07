import { DialogDesktop } from './DialogDesktop'
import { DialogMobile } from './DialogMobile'
import { useDialog } from './useDialog'
import st from './Dialog.module.scss'

const Dialog = () => {
  const {
    content,
    initialFocus,
    isMobile,
    isOpen,
    popupRef,
    title,
    handleOpenChange,
    handleOpenChangeComplete,
  } = useDialog()

  return (
    <div className={st.root}>
      {isMobile ? (
        <DialogMobile
          content={content}
          initialFocus={initialFocus}
          isOpen={isOpen}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          popupRef={popupRef}
          title={title}
        />
      ) : (
        <DialogDesktop
          content={content}
          initialFocus={initialFocus}
          isOpen={isOpen}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          popupRef={popupRef}
          title={title}
        />
      )}
    </div>
  )
}

export { Dialog }
