import type { IInputGroupProps } from '../types/IInputGroupProps'

const useInputGroup = (props: IInputGroupProps) => {
  const { inputs } = props

  return { inputs }
}

export { useInputGroup }
