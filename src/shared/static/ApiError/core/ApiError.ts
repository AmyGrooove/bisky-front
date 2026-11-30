import type { IApiErrorProps } from '../types/IApiErrorProps'
import type { TErrorCode } from '../types/TErrorCode'

class ApiError extends Error {
  readonly code: TErrorCode
  readonly details: Record<string, unknown> | null
  readonly status: number
  readonly requestId?: string

  constructor(props: IApiErrorProps) {
    const { message, code, details, status, requestId } = props

    super(message)

    this.name = 'ApiError'
    this.code = code
    this.details = details
    this.status = status
    this.requestId = requestId
  }
}

export { ApiError }
