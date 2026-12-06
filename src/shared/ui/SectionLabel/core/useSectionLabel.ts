import type { ISectionLabelProps } from '../types/ISectionLabelProps'

const useSectionLabel = (props: ISectionLabelProps) => {
  const { children, className, icon, items = [], onBack } = props

  return { children, className, onBack, icon, items }
}

export { useSectionLabel }
