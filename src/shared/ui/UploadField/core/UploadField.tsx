import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cn } from '@shared/functions/utility/cn'
import { useSharedText } from '@shared/hooks/useSharedText'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useUploadField } from './useUploadField'
import st from './UploadField.module.scss'
import type { IUploadFieldProps } from '../types/IUploadFieldProps'

const UploadField = (props: IUploadFieldProps) => {
  const text = useSharedText()
  const {
    accept,
    className,
    handleChange,
    handleClick,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    inputRef,
    isDisabled,
    isDragging,
    variant,
  } = useUploadField(props)

  return (
    <div
      className={cn(st.root, st[`root_${variant}`], className, {
        [st.root_dragging]: isDragging && !isDisabled,
      })}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <ButtonPrimitive
        className={cn(st.control, { [st.control_disabled]: isDisabled })}
        disabled={isDisabled}
        onClick={handleClick}
      >
        <Icon className={st.icon} name="cloudUpload" />
        {variant !== 'mini' && (
          <Text className={st.label}>
            <div className={st.action}>{text.uploadField.choose}</div>
            <div>
              <div className={st.file}>{text.uploadField.file}</div>
              <div className={st.hint}>{text.uploadField.dropHere}</div>
            </div>
          </Text>
        )}
      </ButtonPrimitive>
      <input
        accept={accept}
        disabled={isDisabled}
        hidden
        onChange={handleChange}
        ref={inputRef}
        type="file"
      />
    </div>
  )
}

export { UploadField }
