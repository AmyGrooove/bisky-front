import { Input } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthEmailTabProps } from '../types/IAuthEmailTabProps'
import st from './AuthEmailTab.module.scss'
import { useAuthEmailTab } from './useAuthEmailTab'

const AuthEmailTab = (props: IAuthEmailTabProps) => {
  const {
    emailField,
    errorMessages,
    handleBack,
    handleEmailChange,
    handleRequestReset,
    isSubmitting,
    text,
  } = useAuthEmailTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.continue}
      onBack={handleBack}
      onSubmit={handleRequestReset}
      errors={errorMessages}
      isLoading={isSubmitting}
    >
      <Input
        {...emailField}
        isDisabled={isSubmitting}
        isPlaceholderVisibleOnFocus
        className={st.email}
        autoComplete="email"
        onChange={handleEmailChange}
        placeholder={text.authModal.fields.email}
        type="email"
      />
    </AuthTab>
  )
}

export { AuthEmailTab }
