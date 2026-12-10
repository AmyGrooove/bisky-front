import { isEmptyArray } from '@shared/functions/checks/isEmptyArray'
import { cn } from '@shared/functions/utility/cn'
import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'

import type { IAddInListModalProps } from '../types/IAddInListModalProps'
import st from './AddInListModal.module.scss'
import { useAddInListModal } from './useAddInListModal'

const AddInListModal = (props: IAddInListModalProps) => {
  const {
    isLoading,
    isAuthRequired,
    isLoadError,
    isRetrying,
    setRetryFocusTarget,
    statusOptions,
    handleChangeStatus,
    handleRetry,
    text,
  } = useAddInListModal(props)

  if (isAuthRequired) {
    return null
  }

  if (isLoading) {
    return <Text render={<output />}>{text.item.addInListModal.loading}</Text>
  }

  if (isLoadError) {
    return (
      <div className={st.section}>
        <Text render={<p />}>{text.item.addInListModal.loadError}</Text>
        <Button
          isLoading={isRetrying}
          onClick={handleRetry}
          ref={setRetryFocusTarget}
        >
          <Text render={<span />}>{text.item.addInListModal.retry}</Text>
        </Button>
      </div>
    )
  }

  return (
    <div
      className={st.root}
      data-color-theme="bisky"
      ref={setRetryFocusTarget}
      tabIndex={-1}
    >
      {!isEmptyArray(statusOptions) ? (
        <div className={st.options}>
          {statusOptions.map(
            ({ label, status, appearance, icon, isCurrent, nextStatus }) => (
              <Button
                className={cn(st.action, st[`action_${appearance}`], {
                  [st.action_current]: isCurrent,
                })}
                isDisabled={isCurrent}
                key={status}
                onClick={() => handleChangeStatus(nextStatus)}
                variant="ghost"
              >
                <span className={st.actionContent}>
                  <Icon name={icon} size={36} />
                  <Text className={st.actionLabel} render={<span />}>
                    {label}
                  </Text>
                </span>
              </Button>
            ),
          )}
        </div>
      ) : (
        <Text>{text.item.addInListModal.noStatuses}</Text>
      )}
    </div>
  )
}

export { AddInListModal }
