import { ROUTES } from '@routes/shared/static/ROUTES'
import { isNil } from '@shared/functions/checks/isNil'
import { Button } from '@shared/ui/Button'
import { CopyText } from '@shared/ui/CopyText'
import { Icon } from '@shared/ui/Icon'
import { Input } from '@shared/ui/Input'
import { Separator } from '@shared/ui/Separator'
import { Text } from '@shared/ui/Text'

import type { INoAuthorizeModalProps } from '../types/INoAuthorizeModalProps'
import st from './NoAuthorizeModal.module.scss'
import { useNoAuthorizeModal } from './useNoAuthorizeModal'

const NoAuthorizeModal = (props: INoAuthorizeModalProps) => {
  const {
    accessCode,
    codeError,
    codeInputRef,
    isBusy,
    isLoggingIn,
    isRegistering,
    onSuccess,
    openPasswordSignIn,
    openSupportModal,
    registerAccount,
    registeredAccessCode,
    registrationError,
    submitAccessCode,
    text,
    updateAccessCode,
  } = useNoAuthorizeModal(props)

  if (!isNil(registeredAccessCode)) {
    return (
      <div className={st.root} key="registrationResult">
        <Text render={<p />}>
          {text.noAuthorizeModal.messages.saveCredentials}
        </Text>
        <CopyText value={registeredAccessCode} variant="input" />
        <Button size="medium" onClick={onSuccess}>
          <Text className={st.action} render={<span />}>
            {text.noAuthorizeModal.actions.continue}
          </Text>
        </Button>
      </div>
    )
  }

  return (
    <div className={st.root} key="authorizationForm">
      <div className={st.section}>
        <Button
          size="medium"
          isLoading={isRegistering}
          isDisabled={isLoggingIn}
          onClick={registerAccount}
          className={st.fullSize}
        >
          <Icon name="user" size={20} />
          <Text className={st.action} render={<span />}>
            {text.noAuthorizeModal.actions.register}
          </Text>
        </Button>
        <Text className={st.note} render={<p />}>
          {text.noAuthorizeModal.legal.notice}{' '}
          <a
            className={st.link}
            href={ROUTES.terms}
            target="_blank"
            rel="noreferrer"
          >
            {text.noAuthorizeModal.legal.termsInline}
          </a>{' '}
          {text.noAuthorizeModal.legal.and}{' '}
          <a
            className={st.link}
            href={ROUTES.privacy}
            target="_blank"
            rel="noreferrer"
          >
            {text.noAuthorizeModal.legal.privacyInline}
          </a>
        </Text>
        {!isNil(registrationError) && (
          <Text className={st.error} render={<p />}>
            {registrationError}
          </Text>
        )}
      </div>
      <div className={st.divider}>
        <Separator className={st.line} />
        <Text className={st.note}>{text.noAuthorizeModal.messages.or}</Text>
        <Separator className={st.line} />
      </div>
      <div className={st.section}>
        <Text render={<p />}>
          {text.noAuthorizeModal.messages.passwordSignIn}
        </Text>
        <Button
          size="medium"
          className={st.fullSize}
          isDisabled={isBusy}
          onClick={openPasswordSignIn}
        >
          <Icon name="lock" size={20} />
          <Text className={st.action} render={<span />}>
            {text.authModal.title}
          </Text>
        </Button>
        <Text className={st.note} render={<p />}>
          {text.noAuthorizeModal.messages.upgradeAccount}
        </Text>
      </div>
      <div className={st.divider}>
        <Separator className={st.line} />
        <Text className={st.note}>{text.noAuthorizeModal.messages.or}</Text>
        <Separator className={st.line} />
      </div>
      <form
        className={st.section}
        data-auto-dialog-focus-id="accessCode"
        onSubmit={submitAccessCode}
      >
        <Text render={<p />}>{text.noAuthorizeModal.messages.codeSignIn}</Text>
        <Input
          autoComplete="off"
          errorText={codeError}
          isDisabled={isBusy}
          isPlaceholderVisibleOnFocus
          name="accessCode"
          onChange={updateAccessCode}
          placeholder={text.noAuthorizeModal.fields.accessCode}
          ref={codeInputRef}
          type="password"
          value={accessCode}
          className={st.fullSize}
        />
        <Button
          size="medium"
          type="submit"
          isLoading={isLoggingIn}
          isDisabled={isRegistering}
          className={st.fullSize}
        >
          <Icon name="keyRound" size={20} />
          <Text className={st.action} render={<span />}>
            {text.authModal.actions.signIn}
          </Text>
        </Button>
      </form>
      <Separator />
      <Button
        size="medium"
        variant="secondary"
        isDisabled={isBusy}
        onClick={openSupportModal}
      >
        <Icon name="info" size={20} />
        <Text className={st.action} render={<span />}>
          {text.noAuthorizeModal.actions.support}
        </Text>
      </Button>
    </div>
  )
}

export { NoAuthorizeModal }
