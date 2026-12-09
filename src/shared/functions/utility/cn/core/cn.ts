import { isNil } from '@shared/functions/checks/isNil'
import { isString } from '@shared/functions/checks/isString'

import type { TCnValue } from '../types/TCnValue'

const cn = (...classNames: TCnValue[]) => {
  return classNames
    .flatMap((className) => {
      if (isNil(className) || className === false) {
        return []
      }

      if (isString(className)) {
        return [className]
      }

      return Object.entries(className)
        .filter(([, isEnabled]) => isEnabled ?? false)
        .map(([name]) => name)
    })
    .join(' ')
}

export { cn }
