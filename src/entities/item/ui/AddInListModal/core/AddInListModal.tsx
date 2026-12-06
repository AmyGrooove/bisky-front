import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isEmptyArray } from '@shared/functions/checks/isEmptyArray'
import { isNil } from '@shared/functions/checks/isNil'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'

import { useAddInListModal } from './useAddInListModal'
import st from './AddInListModal.module.scss'
import type { IAddInListModalProps } from '../types/IAddInListModalProps'

const AddInListModal = (props: IAddInListModalProps) => {
  const text = useEntitiesText()
  const {
    isLoading,
    isAuthRequired,
    isLoadError,
    isRetrying,
    retryFocusRef,
    currentStatusLabel,
    statusOptions,
    handleAuthorize,
    handleChangeStatus,
    handleRetry,
  } = useAddInListModal(props)

  if (isLoading) {
    return <Text render={<output />}>{text.item.addInListModal.loading}</Text>
  }

  if (isLoadError) {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text render={<p />}>{text.item.addInListModal.loadError}</Text>
        <Button
          isLoading={isRetrying}
          onClick={handleRetry}
          ref={retryFocusRef}
        >
          <Text render={<span />}>{text.item.addInListModal.retry}</Text>
        </Button>
      </Box>
    )
  }

  if (isAuthRequired) {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text>{text.item.addInListModal.authorizationRequired}</Text>
        <Button onClick={handleAuthorize} ref={retryFocusRef}>
          <Text render={<span />}>{text.item.addInListModal.authorize}</Text>
        </Button>
      </Box>
    )
  }

  return (
    <Box
      alignItems="start"
      flexDirection="column"
      gap={16}
      ref={retryFocusRef}
      render={<div tabIndex={-1} />}
    >
      {!isNil(currentStatusLabel) && (
        <Box alignItems="baseline" flexWrap="wrap" gap={8}>
          <Text>{text.item.addInListModal.currentStatus}</Text>
          <Text className={st.currentStatus}>{currentStatusLabel}</Text>
        </Box>
      )}
      {!isEmptyArray(statusOptions) ? (
        <Box flexWrap="wrap" gap={8}>
          {statusOptions.map(({ label, status }) => (
            <Button
              key={status}
              onClick={() => handleChangeStatus(status)}
              variant="secondary"
            >
              <Text render={<span />}>{label}</Text>
            </Button>
          ))}
        </Box>
      ) : (
        <Text>{text.item.addInListModal.noStatuses}</Text>
      )}
      {!isNil(currentStatusLabel) && (
        <Button onClick={() => handleChangeStatus(null)} variant="outlined">
          <Text render={<span />}>{text.item.addInListModal.remove}</Text>
        </Button>
      )}
    </Box>
  )
}

export { AddInListModal }
