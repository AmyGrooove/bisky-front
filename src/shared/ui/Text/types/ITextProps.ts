import type { useRender } from '@base-ui/react/use-render'
import type { ComponentProps, MouseEventHandler, ReactNode, Ref } from 'react'
import type { TTextFontSize } from './TTextFontSize'
import type { TTextWeight } from './TTextWeight'

type TTextTag =
  | (Pick<ComponentProps<'a'>, 'rel' | 'target'> & {
      href: string
      onClick?: never
    })
  | {
      href?: never
      onClick: MouseEventHandler<HTMLButtonElement>
      rel?: never
      target?: never
    }

interface ITextProps {
  children: ReactNode

  className?: string
  fontSize?: TTextFontSize
  maxLines?: number
  ref?: Ref<HTMLElement>
  render?: useRender.ComponentProps<'div'>['render']
  tags?: Record<string, TTextTag>
  weight?: TTextWeight
}

export type { ITextProps }
