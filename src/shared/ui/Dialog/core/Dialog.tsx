import { DialogDesktop } from './DialogDesktop'
import { DialogMobile } from './DialogMobile'
import { useDialog } from './useDialog'
import st from './Dialog.module.scss'

const Dialog = () => {
  const {
    content,
    isMobile,
    isOpen,
    isTitleHidden,
    variant,
    title,
    handleOpenChange,
    handleOpenChangeComplete,
  } = useDialog()

  return (
    <div className={st.root}>
      {isMobile ? (
        <DialogMobile
          content={content}
          isOpen={isOpen}
          isTitleHidden={isTitleHidden}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          title={title}
          variant={variant}
        />
      ) : (
        <DialogDesktop
          content={content}
          isOpen={isOpen}
          isTitleHidden={isTitleHidden}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={handleOpenChangeComplete}
          title={title}
          variant={variant}
        />
      )}
    </div>
  )
}

export { Dialog }
