import { Controller } from 'react-hook-form'

import { Button } from '@shared/ui/Button'
import { Input } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthPasswordTabProps } from '../types/IAuthPasswordTabProps'
import st from './AuthPasswordTab.module.scss'
import { useAuthPasswordTab } from './useAuthPasswordTab'

const AuthPasswordTab = (props: IAuthPasswordTabProps) => {
  const {
    control,
    errorMessages,
    handleBack,
    handleEmail,
    handleFieldChange,
    handleLogin,
    isSubmitting,
    text,
  } = useAuthPasswordTab(props)

  return (
    <AuthTab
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
      <div className={st.fields}>
        <Controller
          control={control}
          name="username"
          render={(controller) => (
            <Input
              {...controller.field}
              isPlaceholderVisibleOnFocus
              className={st.username}
              autoComplete="username"
              onChange={(value) =>
                handleFieldChange(value, controller.field.onChange)
              }
              placeholder={text.authModal.fields.username}
            />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={(controller) => (
            <Input
              {...controller.field}
              isPlaceholderVisibleOnFocus
              className={st.password}
              autoComplete="current-password"
              onChange={(value) =>
                handleFieldChange(value, controller.field.onChange)
              }
              placeholder={text.authModal.fields.password}
              type="password"
            />
          )}
        />
      </div>
    </AuthTab>
  )
}

export { AuthPasswordTab }
