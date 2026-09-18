import type { Ref } from 'react'
import type { TIconName } from '@shared/ui/Icon'

interface IAttachmentProps {
  src: string | null

  alt?: string
  className?: string
  fallbackIcon?: TIconName
  ref?: Ref<HTMLSpanElement>
}

export type { IAttachmentProps }
