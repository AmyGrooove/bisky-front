import { DialogDesktop } from './DialogDesktop'
import { DialogMobile } from './DialogMobile'
import { useDialog } from './useDialog'
import st from './Dialog.module.scss'

const Dialog = () => {
  const {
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
  } = useDialog()

  const dialogContent = isContentMounted && (
    <div className={st.contentFrame} ref={handleContentFrameRef}>
      <div className={st.content}>{content}</div>
    </div>
  )

  return (
    <div className={st.root}>
      {isMobile ? (
        <DialogMobile
          content={dialogContent}
          initialFocus={initialFocus}
          isOpen={isOpen}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          popupRef={popupRef}
          title={title}
        />
      ) : (
        <DialogDesktop
          content={dialogContent}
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
