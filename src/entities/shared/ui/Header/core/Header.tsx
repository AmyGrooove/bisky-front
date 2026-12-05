'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { isNil } from '@shared/functions/checks/isNil'
import { Button } from '@shared/ui/Button'
import { Skeleton } from '@shared/ui/Skeleton'
import { Text } from '@shared/ui/Text'
import { ProfileMenu } from './ProfileMenu'
import { useHeader } from './useHeader'
import st from './Header.module.scss'

const Header = () => {
  const text = useEntitiesText()
  const {
    handleRetry,
    handleSignIn,
    isAccountUnavailable,
    isFetching,
    isPending,
    user,
  } = useHeader()

  return (
    <header className={st.root}>
      <MiniLogo size="medium" />
      {isPending ? (
        <Skeleton className={st.skeleton} />
      ) : !isNil(user) ? (
        <ProfileMenu data={user} />
      ) : isAccountUnavailable ? (
        <div className={st.error}>
          <Text render={<output />}>{text.header.accountUnavailable}</Text>
          <Button
            isLoading={isFetching}
            onClick={handleRetry}
            variant="outlined"
          >
            <Text render={<span />}>{text.header.retry}</Text>
          </Button>
        </div>
      ) : (
        <Button onClick={handleSignIn} size="large">
          <Text fontSize={20} render={<span />} weight={700}>
            {text.authModal.actions.signIn}
          </Text>
        </Button>
      )}
    </header>
  )
}

export { Header }
