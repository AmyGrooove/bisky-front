import { isNil } from '@shared/functions/checks/isNil'
import { Attachment } from '@shared/ui/Attachment'
import { Button } from '@shared/ui/Button'
import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Separator } from '@shared/ui/Separator'
import { Text } from '@shared/ui/Text'
import { useProfileMenu } from './useProfileMenu'
import st from './ProfileMenu.module.scss'
import type { IProfileMenuProps } from '../types/IProfileMenuProps'

const ProfileMenu = (props: IProfileMenuProps) => {
  const {
    avatarUrl,
    copyUsername,
    displayName,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    signOut,
    username,
  } = useProfileMenu(props)

  return (
    <Dropdown
      align="end"
      content={
        <div className={st.panel}>
          <Text className={st.username} render={<span />} weight={700}>
            {username}
          </Text>
          <Button onClick={() => void handleCopyUsername()} variant="ghost">
            <Text render={<span />}>{copyUsername}</Text>
          </Button>
          <Separator />
          <Button
            isLoading={isSigningOut}
            onClick={handleSignOut}
            variant="secondary"
          >
            <Text render={<span />}>{signOut}</Text>
          </Button>
        </div>
      }
    >
      <span className={st.trigger}>
        {!isNil(avatarUrl) ? (
          <Attachment alt="" className={st.avatar} src={avatarUrl} />
        ) : (
          <span className={st.avatar}>
            <Icon name="imageOff" size={20} />
          </span>
        )}
        <Text className={st.name} render={<span />} weight={700}>
          {displayName}
        </Text>
        <Icon name="chevronDown" size={16} />
      </span>
    </Dropdown>
  )
}

export { ProfileMenu }
