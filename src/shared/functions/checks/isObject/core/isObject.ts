import { isArray } from '@shared/functions/checks/isArray'
import { isNil } from '@shared/functions/checks/isNil'

const isObject = (value: unknown): value is Record<string, unknown> => {
  return typeof value === 'object' && !isNil(value) && !isArray(value)
}

export { isObject }
