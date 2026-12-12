'use client'

import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { isNil } from '@shared/functions/checks/isNil'
import { Button } from '@shared/ui/Button'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { ProfileMenu } from './ProfileMenu'
import { useHeader } from './useHeader'
import st from './Header.module.scss'

const Header = () => {
  const {
    handleRetry,
    handleSignIn,
    isAccountUnavailable,
    isGuest,
    isFetching,
    isPending,
    text,
    user,
  } = useHeader()

  return (
    <header className={st.root}>
      <MiniLogo />
      {isPending && <Skeleton className={st.skeleton} />}
      {!isNil(user) && <ProfileMenu data={user} />}
      {isAccountUnavailable && (
        <div className={st.error}>
          <Text render={<output />}>{text.header.accountUnavailable}</Text>
          <Button
            isLoading={isFetching}
            onClick={handleRetry}
            variant="outlined"
          >
            {text.header.retry}
          </Button>
        </div>
      )}
      {isGuest && (
        <Button onClick={handleSignIn} size="big">
          {text.authModal.actions.signIn}
        </Button>
      )}
    </header>
  )
}

export { Header }
