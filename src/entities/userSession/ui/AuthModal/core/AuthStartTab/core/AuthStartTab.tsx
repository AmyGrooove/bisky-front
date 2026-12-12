import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Input } from '@shared/ui/Input'
import { Separator } from '@shared/ui/Separator'

import { AuthTab } from '../../AuthTab'
import type { IAuthStartTabProps } from '../types/IAuthStartTabProps'
import st from './AuthStartTab.module.scss'
import { useAuthStartTab } from './useAuthStartTab'

const AuthStartTab = (props: IAuthStartTabProps) => {
  const { errorMessages, goToPassword, text, username } = useAuthStartTab(props)

  return (
    <AuthTab
      title={text.authModal.title}
      onSubmit={goToPassword}
      errors={errorMessages}
    >
      <div className={st.loginForm} data-auto-dialog-focus-id="username">
        <Input
          {...username}
          isPlaceholderVisibleOnFocus
          placeholder={text.authModal.fields.username}
          autoComplete="username"
        />
        <Button size="medium" type="submit">
          <Icon name="keyRound" size={20} />
          {text.authModal.actions.signInWithPassword}
        </Button>
      </div>
      <Separator />
      <Button size="medium" isDisabled className={st.button}>
        {text.authModal.actions.soon}
      </Button>
    </AuthTab>
  )
}

export { AuthStartTab }
