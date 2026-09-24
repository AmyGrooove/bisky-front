import { isString } from '@shared/functions/checks/isString'

const isMongoObjectId = (value: unknown) => {
  return isString(value) && /^[a-fA-F0-9]{24}$/.test(value)
}

export { isMongoObjectId }
