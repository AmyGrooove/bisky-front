import type { IAddInListModalProps } from '../../../types/IAddInListModalProps'

interface IOpenAddInListModalProps extends Omit<
  IAddInListModalProps,
  'onAuthorize'
> {
  isGuest?: boolean
}

export type { IOpenAddInListModalProps }
