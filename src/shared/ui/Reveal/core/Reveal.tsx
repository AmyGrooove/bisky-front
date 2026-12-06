import { cn } from '@shared/functions/utility/cn'
import { useReveal } from './useReveal'
import st from './Reveal.module.scss'
import type { IRevealProps } from '../types/IRevealProps'

const Reveal = (props: IRevealProps) => {
  const { content, isExpanded, ref } = useReveal(props)

  return (
    <div
      className={cn(st.root, { [st.root_expanded]: isExpanded })}
      inert={!isExpanded}
      ref={ref}
    >
      <div className={st.content}>{content}</div>
    </div>
  )
}

export { Reveal }
