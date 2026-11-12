'use client'

import { isNil } from '@shared/functions/checks/isNil'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'

import { useAddInListModal } from './useAddInListModal'
import type { IAddInListModalProps } from '../types/IAddInListModalProps'

const AddInListModal = (props: IAddInListModalProps) => {
  const {
    labels,
    isLoading,
    isAuthRequired,
    isLoadError,
    isRetrying,
    currentStatusLabel,
    statusOptions,
    handleAuthorize,
    handleChangeStatus,
    handleRetry,
  } = useAddInListModal(props)

  if (isLoading) {
    return <Text render={<output />}>{labels.loading}</Text>
  }

  if (isLoadError) {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text render={<p role="alert" />}>{labels.loadError}</Text>
        <Button isLoading={isRetrying} onClick={handleRetry}>
          <Text render={<span />}>{labels.retry}</Text>
        </Button>
      </Box>
    )
  }

  if (isAuthRequired) {
    return (
      <Box alignItems="start" flexDirection="column" gap={12}>
        <Text>{labels.authorizationRequired}</Text>
        <Button onClick={handleAuthorize}>
          <Text render={<span />}>{labels.authorize}</Text>
        </Button>
      </Box>
    )
  }

  return (
    <Box alignItems="start" flexDirection="column" gap={16}>
      {!isNil(currentStatusLabel) && (
        <Box alignItems="baseline" flexWrap="wrap" gap={8}>
          <Text>{labels.currentStatus}</Text>
          <Text weight={700}>{currentStatusLabel}</Text>
        </Box>
      )}
      {statusOptions.length > 0 ? (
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
        <Text>{labels.noStatuses}</Text>
      )}
      {!isNil(currentStatusLabel) && (
        <Button onClick={() => handleChangeStatus(null)} variant="outlined">
          <Text render={<span />}>{labels.remove}</Text>
        </Button>
      )}
    </Box>
  )
}

export { AddInListModal }
