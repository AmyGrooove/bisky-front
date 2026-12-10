import { createEvent, createStore } from 'effector'
import { INITIAL_DIALOG_STATE } from '../static/INITIAL_DIALOG_STATE'
import type { IDialogState } from '../types/IDialogState'
import type { ISetDialogProps } from '../types/ISetDialogProps'

const setDialogEvent = createEvent<ISetDialogProps>()
const closeDialogEvent = createEvent()
const clearDialogEvent = createEvent()

const $dialog = createStore<IDialogState>(INITIAL_DIALOG_STATE)
  .on(setDialogEvent, (_, dialog) => {
    return {
      ...dialog,
      isOpen: true,
    }
  })
  .on(closeDialogEvent, (dialog) => {
    return {
      ...dialog,
      isOpen: false,
    }
  })
  .on(clearDialogEvent, (dialog) => {
    if (dialog.isOpen) {
      return dialog
    }

    return INITIAL_DIALOG_STATE
  })

const setDialog = (dialog: ISetDialogProps) => {
  setDialogEvent(dialog)
}

const closeDialog = () => {
  closeDialogEvent()
}

const getIsDialogOpen = () => $dialog.getState().isOpen

const clearDialog = () => {
  clearDialogEvent()
}

export { $dialog, clearDialog, closeDialog, getIsDialogOpen, setDialog }
