import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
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
  const text = useEntitiesText()
  const {
    avatarUrl,
    displayName,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    username,
  } = useProfileMenu(props)

  return (
    <Dropdown
      align="end"
      content={
        <div className={st.panel}>
          <Text
            className={st.username}
            render={<PopoverPrimitive.Title />}
            weight={700}
          >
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
      <span className={st.trigger}>
        <Attachment
          alt=""
          className={st.avatar}
          fallbackIcon="user"
          src={avatarUrl}
        />
        <Text className={st.name} render={<span />} weight={700}>
          {displayName}
        </Text>
        <Icon name="chevronDown" size={16} />
      </span>
    </Dropdown>
  )
}

export { ProfileMenu }
