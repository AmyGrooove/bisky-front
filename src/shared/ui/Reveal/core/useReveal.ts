import { useLayoutEffect, useRef, useState } from 'react'
import { isNil } from '@shared/functions/checks/isNil'
import type { IRevealProps } from '../types/IRevealProps'

const useReveal = (props: IRevealProps) => {
  const { children, isVisible = true } = props

  const nextContent = children === false ? null : children

  const ref = useRef<HTMLDivElement>(null)
  const [content, setContent] = useState(nextContent)
  const isContentPresent = !isNil(nextContent)
  const isExpanded = isContentPresent && isVisible
  const isExitPending = !isContentPresent && !isNil(content)

  if (isContentPresent && !Object.is(content, nextContent)) {
    setContent(nextContent)
  }

  useLayoutEffect(() => {
    if (!isExitPending) {
      return
    }

    const transitions = ref.current?.getAnimations?.() ?? []
    let isCancelled = false

    void Promise.allSettled(
      transitions.map((transition) => transition.finished),
    ).then(() => {
      if (!isCancelled) {
        setContent(null)
      }
    })

    return () => {
      isCancelled = true
    }
  }, [isExitPending])

  return { content, isExpanded, ref }
}

export { useReveal }
