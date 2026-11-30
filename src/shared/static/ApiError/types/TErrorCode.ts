import type { ERROR_CODES } from '../static/ERROR_CODES'

type TErrorCode = (typeof ERROR_CODES)[number] | `HTTP_${number}`

export type { TErrorCode }
