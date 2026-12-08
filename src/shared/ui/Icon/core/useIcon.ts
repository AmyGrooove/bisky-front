import { isNil } from '@shared/functions/checks/isNil'
import type { IIconProps } from '../types/IIconProps'
import { ICON_COMPONENTS } from '../static/ICON_COMPONENTS'

const useIcon = (props: IIconProps) => {
  const { className, name, ref, render, size } = props

  const IconComponent = ICON_COMPONENTS[name]
  const isLoading = name === 'loading' && isNil(render)

  return {
    className,
    IconComponent,
    isLoading,
    ref,
    render,
    size,
  }
}

export { useIcon }
