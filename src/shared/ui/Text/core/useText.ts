import { isNil } from '@shared/functions/checks/isNil'
import type { ITextProps } from '../types/ITextProps'

const useText = (props: ITextProps) => {
  const { children, className, fontSize, maxLines, ref, render, weight } = props

  const isMaxLinesEnabled = !isNil(maxLines)
  const style = {
    WebkitLineClamp: maxLines,
  }

  return {
    children,
    className,
    fontSize,
    isMaxLinesEnabled,
    ref,
    render,
    style,
    weight,
  }
}

export { useText }
