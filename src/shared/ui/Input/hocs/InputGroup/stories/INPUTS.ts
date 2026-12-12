import type { IInputGroupProps } from '../types/IInputGroupProps'

const INPUTS: IInputGroupProps['inputs'] = [
  { name: 'firstName', placeholder: 'Имя' },
  { name: 'lastName', placeholder: 'Фамилия' },
  { name: 'email', placeholder: 'Почта' },
  { name: 'phone', placeholder: 'Телефон' },
].map((input) => ({ ...input, value: '', onChange: () => {} }))

export { INPUTS }
