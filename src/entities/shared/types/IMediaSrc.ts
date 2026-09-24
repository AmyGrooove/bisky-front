import type { TMediaSource } from './TMediaSource'
import type { TMediaType } from './TMediaType'

interface IMediaSrc {
  src: string
  source: TMediaSource | null
  language: string | null
  type: TMediaType
}

export type { IMediaSrc }
