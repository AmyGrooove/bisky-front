import { Input as InputPrimitive } from '@base-ui/react/input'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Icon } from '@shared/ui/Icon'
import { Reveal } from '@shared/ui/Reveal'
import { Text } from '@shared/ui/Text'
import { useInput } from './useInput'
import st from './Input.module.scss'
import type { IInputProps } from '../types/IInputProps'

const Input = (props: IInputProps) => {
  const {
    autoComplete,
    className,
    handleChange,
    icon,
    isDisabled,
    isError,
    isLabelVisuallyHidden,
    isPlaceholderVisibleOnFocus,
    label,
    messageText,
    name,
    onBlur,
    onFocus,
    placeholder,
    ref,
    type,
    value,
  } = useInput(props)

  return (
    <div
      className={cn(st.root, className, {
        [st.root_disabled]: isDisabled,
        [st.root_error]: isError,
      })}
    >
      <label className={st.field}>
        {!isNil(label) && (
          <Text
            className={cn(st.label, {
              [st.labelVisuallyHidden]: isLabelVisuallyHidden,
            })}
            maxLines={2}
            render={<span />}
          >
            {label}
          </Text>
        )}
        <span className={st.control}>
          {!isNil(icon) && <Icon name={icon} className={st.icon} />}
          <InputPrimitive
            autoComplete={autoComplete}
            className={cn(st.input, {
              [st.input_hidePlaceholderOnFocus]: !isPlaceholderVisibleOnFocus,
            })}
            disabled={isDisabled}
            name={name}
            onBlur={onBlur}
            onFocus={onFocus}
            onValueChange={handleChange}
            placeholder={placeholder}
            ref={ref}
            type={type}
            value={value}
          />
        </span>
      </label>
      <Reveal>
        {!isNil(messageText) && (
          <Text
            className={cn(st.hintText, { [st.hintText_error]: isError })}
            maxLines={2}
            render={<span />}
          >
            {messageText}
          </Text>
        )}
      </Reveal>
    </div>
  )
}

export { Input }
