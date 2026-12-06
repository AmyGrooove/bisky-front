import { Controller } from 'react-hook-form'

import { Input } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthEmailTabProps } from '../types/IAuthEmailTabProps'
import st from './AuthEmailTab.module.scss'
import { useAuthEmailTab } from './useAuthEmailTab'

const AuthEmailTab = (props: IAuthEmailTabProps) => {
  const {
    control,
    handleBack,
    handleEmailChange,
    handleRequestReset,
    isSubmitting,
    requestErrors,
    text,
  } = useAuthEmailTab(props)

  return (
    <AuthTab
      title={text.authModal.resetTitle}
      submitLabel={text.authModal.actions.continue}
      onBack={handleBack}
      onSubmit={handleRequestReset}
      errors={requestErrors}
      isLoading={isSubmitting}
    >
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <Input
            {...field}
            isDisabled={isSubmitting}
            isPlaceholderVisibleOnFocus
            className={st.email}
            autoComplete="email"
            errorText={fieldState.error?.message}
            onChange={(value) => handleEmailChange(value, field.onChange)}
            placeholder={text.authModal.fields.email}
            type="email"
          />
        )}
      />
    </AuthTab>
  )
}

export { AuthEmailTab }
