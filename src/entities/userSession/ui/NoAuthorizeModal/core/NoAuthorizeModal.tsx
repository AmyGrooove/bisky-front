import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isNil } from '@shared/functions/checks/isNil'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'

import { useNoAuthorizeModal } from './useNoAuthorizeModal'
import st from './NoAuthorizeModal.module.scss'
import type { TNoAuthorizeModalProps } from '../types/TNoAuthorizeModalProps'

const NoAuthorizeModal = (props: TNoAuthorizeModalProps) => {
  const text = useEntitiesText()
  const {
    continueButtonRef,
    errorMessage,
    handleContinue,
    handleOpenAuth,
    handleRegister,
    isPending,
    registration,
  } = useNoAuthorizeModal(props)

  return (
    <div className={st.root}>
      {isNil(registration) ? (
        <>
          <Text render={<p />}>
            {text.noAuthorizeModal.messages.signInRequired}
          </Text>
          <Button isDisabled={isPending} onClick={handleOpenAuth}>
            <Text render={<span />}>
              {text.noAuthorizeModal.actions.signIn}
            </Text>
          </Button>
          <Button
            isLoading={isPending}
            onClick={handleRegister}
            variant="secondary"
          >
            <Text render={<span />}>
              {text.noAuthorizeModal.actions.register}
            </Text>
          </Button>
          {!isNil(errorMessage) && (
            <Text className={st.error} render={<p role="alert" />}>
              {errorMessage}
            </Text>
          )}
        </>
      ) : (
        <>
          <Text render={<p />}>
            {text.noAuthorizeModal.messages.saveCredentials}
          </Text>
          <dl className={st.credentials}>
            <Text fontSize={12} render={<dt />}>
              {text.authModal.fields.username}
            </Text>
            <Text render={<dd />} weight={700}>
              {registration.username}
            </Text>
            <Text fontSize={12} render={<dt />}>
              {text.authModal.fields.accessCode}
            </Text>
            <Text className={st.code} render={<dd />}>
              <code>{registration.accessCode}</code>
            </Text>
          </dl>
          <Button onClick={handleContinue} ref={continueButtonRef}>
            <Text render={<span />}>
              {text.noAuthorizeModal.actions.continue}
            </Text>
          </Button>
        </>
      )}
    </div>
  )
}

export { NoAuthorizeModal }
