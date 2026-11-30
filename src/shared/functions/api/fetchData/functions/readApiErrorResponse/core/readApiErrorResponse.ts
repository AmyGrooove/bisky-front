import { isNil } from '@shared/functions/checks/isNil'
import { isObject } from '@shared/functions/checks/isObject'
import { isString } from '@shared/functions/checks/isString'
import { ERROR_CODES } from '@shared/static/ApiError'
import type { IApiErrorResponse } from '@shared/static/ApiError'
import { getSharedText } from '@shared/hooks/useSharedText/functions/getSharedText'

const readApiErrorResponse = async (
  response: Response,
): Promise<IApiErrorResponse> => {
  const fallbackErrorResponse: IApiErrorResponse = {
    code: 'INTERNAL_ERROR',
    details: null,
    message: getSharedText().apiErrors.networkError({
      status: response.status,
    }),
  }

  try {
    const body: unknown = await response.json()

    if (!isObject(body)) {
      return fallbackErrorResponse
    }

    const error = isObject(body.error) ? body.error : body
    const { details, message, requestId } = error
    const httpCode = `HTTP_${response.status}` as const
    const code =
      error.code === httpCode
        ? httpCode
        : ERROR_CODES.find((knownCode) => knownCode === error.code)

    if (
      isNil(code) ||
      !isString(message) ||
      (details !== null && !isObject(details))
    ) {
      return fallbackErrorResponse
    }

    return {
      code,
      details,
      message,
      ...(isString(requestId) && { requestId }),
    }
  } catch {
    return fallbackErrorResponse
  }
}

export { readApiErrorResponse }
