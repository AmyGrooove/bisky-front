import { isNil } from '@shared/functions/checks/isNil'
import { TOAST_MANAGER } from '../../../static/TOAST_MANAGER'
import { TOAST_TYPE_TIMEOUTS } from '../../../static/TOAST_TYPE_TIMEOUTS'
import type { IUpdateToastProps } from '../types/IUpdateToastProps'

const updateToast = (props: IUpdateToastProps) => {
  const { toastId, action, description, title, type } = props

  TOAST_MANAGER.update(toastId, {
    data: isNil(action)
      ? undefined
      : { label: action.label, onClick: action.onClick },
    description,
    title,
    timeout: TOAST_TYPE_TIMEOUTS[type ?? 'info'],
    type,
  })
}

export { updateToast }
