import { Controller } from 'react-hook-form'

import { Input } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthNewPasswordTabProps } from '../types/IAuthNewPasswordTabProps'
import st from './AuthNewPasswordTab.module.scss'
import { useAuthNewPasswordTab } from './useAuthNewPasswordTab'

const AuthNewPasswordTab = (props: IAuthNewPasswordTabProps) => {
  const {
    control,
    errorMessages,
    handleBack,
    handleReset,
    isSubmitting,
    text,
  } = useAuthNewPasswordTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.resetPassword}
      onBack={handleBack}
      onSubmit={handleReset}
      errors={errorMessages}
      isLoading={isSubmitting}
    >
      <div className={st.fields}>
        <Controller
          control={control}
          name="newPassword"
          render={({ field, fieldState }) => (
            <Input
              {...field}
              className={st.password}
              autoComplete="new-password"
              errorText={fieldState.error?.message}
              isPlaceholderVisibleOnFocus
              placeholder={text.authModal.fields.newPassword}
              type="password"
            />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field, fieldState }) => (
            <Input
              {...field}
              className={st.confirmation}
              autoComplete="new-password"
              errorText={fieldState.error?.message}
              isPlaceholderVisibleOnFocus
              placeholder={text.authModal.fields.confirmPassword}
              type="password"
            />
          )}
        />
      </div>
    </AuthTab>
  )
}

export { AuthNewPasswordTab }
