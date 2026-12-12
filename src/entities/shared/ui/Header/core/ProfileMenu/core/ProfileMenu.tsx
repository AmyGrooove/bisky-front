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
    data,
    viewport,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    text,
  } = useProfileMenu(props)

  if (viewport === 'mobile') {
    return null
  }

  return (
    <Dropdown
      align="end"
      content={
        <div className={st.panel}>
          <Text className={st.username} render={<PopoverPrimitive.Title />}>
            {data.username}
          </Text>
          <Button onClick={() => void handleCopyUsername()} variant="ghost">
            {text.header.copyUsername}
          </Button>
          <Separator />
          <Button
            isLoading={isSigningOut}
            onClick={handleSignOut}
            variant="secondary"
          >
            {text.header.signOut}
          </Button>
        </div>
      }
    >
      <button className={st.root} type="button">
        <Attachment
          className={st.avatar}
          fallbackIcon="user"
          src={data.avatarUrl}
        />
        <Text className={st.name} render={<span />}>
          {data.displayName}
        </Text>
        <Icon className={st.chevron} name="chevronDown" size={16} />
      </button>
    </Dropdown>
  )
}

export { ProfileMenu }
