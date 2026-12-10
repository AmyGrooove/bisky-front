import { Popover as PopoverPrimitive } from '@base-ui/react/popover'

import { Attachment } from '@shared/ui/Attachment'
import { Button } from '@shared/ui/Button'
import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Separator } from '@shared/ui/Separator'
import { Text } from '@shared/ui/Text'
import type { IProfileMenuProps } from '../types/IProfileMenuProps'
import { useProfileMenu } from './useProfileMenu'
import st from './ProfileMenu.module.scss'

const ProfileMenu = (props: IProfileMenuProps) => {
  const {
    avatarUrl,
    displayName,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    text,
    username,
  } = useProfileMenu(props)

  return (
    <Dropdown
      align="end"
      content={
        <div className={st.panel}>
          <Text className={st.username} render={<PopoverPrimitive.Title />}>
            {username}
          </Text>
          <Button onClick={() => void handleCopyUsername()} variant="ghost">
            <Text render={<span />}>{text.header.copyUsername}</Text>
          </Button>
          <Separator />
          <Button
            isLoading={isSigningOut}
            onClick={handleSignOut}
            variant="secondary"
          >
            <Text render={<span />}>{text.header.signOut}</Text>
          </Button>
        </div>
      }
    >
      <button className={st.root} type="button">
        <Attachment
          alt=""
          className={st.avatar}
          fallbackIcon="user"
          src={avatarUrl}
        />
        <Text className={st.name} render={<span />}>
          {displayName}
        </Text>
        <Icon name="chevronDown" size={16} />
      </button>
    </Dropdown>
  )
}

export { ProfileMenu }
