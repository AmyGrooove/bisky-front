import { isNil } from '@shared/functions/checks/isNil'
import { useState } from 'react'
import type { ImageLoadingStatus } from '@base-ui/react/avatar'
import type { IAttachmentProps } from '../types/IAttachmentProps'

const useAttachment = (props: IAttachmentProps) => {
  const { alt = '', className, fallbackIcon = 'imageOff', ref, src } = props

  const [imageLoadingStatus, setImageLoadingStatus] =
    useState<ImageLoadingStatus>('idle')

  const isError = isNil(src) || imageLoadingStatus === 'error'
  const isLoaded = !isNil(src) && imageLoadingStatus === 'loaded'

  const handleImageLoadingStatusChange = (
    nextImageLoadingStatus: ImageLoadingStatus,
  ) => {
    setImageLoadingStatus(nextImageLoadingStatus)
  }

  return {
    alt,
    className,
    fallbackIcon,
    handleImageLoadingStatusChange,
    isError,
    isLoaded,
    ref,
    src,
  }
}

export { useAttachment }
