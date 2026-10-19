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
    accountUnavailable,
    handleRetry,
    handleSignIn,
    isAccountUnavailable,
    isFetching,
    isPending,
    retry,
    signIn,
    user,
  } = useHeader()

  return (
    <header className={st.root}>
      <MiniLogo size="large" />
      {isPending ? (
        <Skeleton className={st.skeleton} />
      ) : !isNil(user) ? (
        <ProfileMenu user={user} />
      ) : isAccountUnavailable ? (
        <div className={st.error}>
          <Text render={<output />}>{accountUnavailable}</Text>
          <Button
            isLoading={isFetching}
            onClick={handleRetry}
            variant="outlined"
          >
            <Text render={<span />}>{retry}</Text>
          </Button>
        </div>
      ) : (
        <Button onClick={handleSignIn} size="large">
          <Text fontSize={20} render={<span />} weight={700}>
            {signIn}
          </Text>
        </Button>
      )}
    </header>
  )
}

export { Header }
