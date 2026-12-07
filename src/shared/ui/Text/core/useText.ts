import { isNil } from '@shared/functions/checks/isNil'
import type { ITextProps } from '../types/ITextProps'
import { renderTextContent } from '../functions/renderTextContent'

const useText = (props: ITextProps) => {
  const { children, className, fontSize, maxLines, ref, render, tags, weight } =
    props

  const content = renderTextContent(children, tags)
  const isMaxLinesEnabled = !isNil(maxLines)
  const style = {
    WebkitLineClamp: maxLines,
  }

  return {
    className,
    content,
    fontSize,
    isMaxLinesEnabled,
    ref,
    render,
    style,
    weight,
  }
}

export { useText }
