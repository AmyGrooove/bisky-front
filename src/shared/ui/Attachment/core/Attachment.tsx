import { Avatar } from '@base-ui/react/avatar'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Skeleton } from '@shared/ui/Skeleton'
import { useAttachment } from './useAttachment'
import st from './Attachment.module.scss'
import type { IAttachmentProps } from '../types/IAttachmentProps'

const Attachment = (props: IAttachmentProps) => {
  const {
    alt,
    className,
    fallbackIcon,
    handleImageLoadingStatusChange,
    isError,
    isLoaded,
    ref,
    src,
  } = useAttachment(props)

  return (
    <Avatar.Root
      className={cn(st.root, className, {
        [st.root_error]: isError,
        [st.root_loaded]: isLoaded,
      })}
      ref={ref}
    >
      <Skeleton className={st.skeleton} render={<div />} />
      {!isNil(src) && (
        <Avatar.Image
          alt={alt}
          className={st.image}
          keepMounted
          loading="lazy"
          onLoadingStatusChange={handleImageLoadingStatusChange}
          src={src}
        />
      )}
      {isError && <Icon className={st.errorIcon} name={fallbackIcon} />}
    </Avatar.Root>
  )
}

export { Attachment }
