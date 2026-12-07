import type { IInputProps } from '../../../types/IInputProps'

interface IInputGroupItem extends IInputProps {
  name: string
}

interface IInputGroupProps {
  inputs: readonly IInputGroupItem[]
}

export type { IInputGroupProps }
