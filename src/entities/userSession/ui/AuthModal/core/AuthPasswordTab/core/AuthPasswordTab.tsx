import { Button } from '@shared/ui/Button'
import { InputGroup } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthPasswordTabProps } from '../types/IAuthPasswordTabProps'
import st from './AuthPasswordTab.module.scss'
import { useAuthPasswordTab } from './useAuthPasswordTab'

const AuthPasswordTab = (props: IAuthPasswordTabProps) => {
  const {
    errorMessages,
    handleBack,
    handleEmail,
    handleLogin,
    inputs,
    isSubmitting,
    text,
  } = useAuthPasswordTab(props)

  return (
    <AuthTab
      className={st.root}
      title={text.authModal.title}
      submitLabel={text.authModal.actions.signIn}
      onSubmit={handleLogin}
      onBack={handleBack}
      errors={errorMessages}
      isLoading={isSubmitting}
      footer={
        <Button
          className={st.link}
          variant="ghost"
          isDisabled={isSubmitting}
          onClick={handleEmail}
          size="small"
        >
          {text.authModal.actions.signInWithEmail}
        </Button>
      }
    >
      <InputGroup inputs={inputs} />
    </AuthTab>
  )
}

export { AuthPasswordTab }
