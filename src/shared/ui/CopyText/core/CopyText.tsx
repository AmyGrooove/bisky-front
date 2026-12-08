'use client'

import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import type { ICopyTextProps } from '../types/ICopyTextProps'
import { useCopyText } from './useCopyText'
import st from './CopyText.module.scss'

const CopyText = (props: ICopyTextProps) => {
  const { handleClick, isIconVisible, value, variant } = useCopyText(props)

  const icon = isIconVisible ? <Icon className={st.icon} name="copy" /> : null

  if (variant === 'input') {
    return (
      <button className={st.root} onClick={handleClick} type="button">
        <Text className={st.fieldValue} render={<span />}>
          {value}
        </Text>
        {icon}
      </button>
    )
  }

  if (variant === 'button') {
    return (
      <Button onClick={handleClick} type="button">
        <Text className={st.value} render={<span />}>
          {value}
        </Text>
        {icon}
      </Button>
    )
  }

  return (
    <Text render={<span />}>
      <button className={st.link} onClick={handleClick} type="button">
        <span className={st.label}>{value}</span>
        {icon}
      </button>
    </Text>
  )
}

export { CopyText }
