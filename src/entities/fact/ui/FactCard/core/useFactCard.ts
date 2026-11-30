import type { IFactCardProps } from '../types/IFactCardProps'

const useFactCard = (props: IFactCardProps) => {
  const { data, className, variant = 'big' } = props

  return { data, className, variant }
}

export { useFactCard }
