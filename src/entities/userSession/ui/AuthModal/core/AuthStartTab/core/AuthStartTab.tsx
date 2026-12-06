import { Controller } from 'react-hook-form'

import { Input } from '@shared/ui/Input'

import { AuthTab } from '../../AuthTab'
import type { IAuthStartTabProps } from '../types/IAuthStartTabProps'
import { useAuthStartTab } from './useAuthStartTab'
import { Button } from '@shared/ui/Button'
import st from './AuthStartTab.module.scss'
import { Separator } from '@shared/ui/Separator'

const AuthStartTab = (props: IAuthStartTabProps) => {
  const { control, errorMessages, goToPassword, text } = useAuthStartTab(props)

  return (
    <AuthTab
      title={text.authModal.title}
      onSubmit={goToPassword}
      errors={errorMessages}
    >
      <div className={st.loginForm}>
        <Controller
          control={control}
          name="username"
          render={(controller) => (
            <Input
              {...controller.field}
              isPlaceholderVisibleOnFocus
              placeholder={text.authModal.fields.username}
              autoComplete="username"
            />
          )}
        />
        <Button size="big" type="submit">
          {text.authModal.actions.signInWithPassword}
        </Button>
      </div>
      <Separator />
      <Button size="big" isDisabled className={st.button}>
        {text.authModal.actions.soon}
      </Button>
    </AuthTab>
  )
}

export { AuthStartTab }
