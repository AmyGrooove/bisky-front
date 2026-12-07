import { cn } from '@shared/functions/utility/cn'

import { Input } from '../../../core/Input'
import type { IInputGroupProps } from '../types/IInputGroupProps'
import st from './InputGroup.module.scss'
import { useInputGroup } from './useInputGroup'

const InputGroup = (props: IInputGroupProps) => {
  const { inputs } = useInputGroup(props)

  return (
    <div className={st.root}>
      {inputs.map((input) => (
        <Input
          {...input}
          key={input.name}
          className={cn(st.input, input.className)}
        />
      ))}
    </div>
  )
}

export { InputGroup }
