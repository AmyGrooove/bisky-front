import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePostLogout } from '@entities/userSession/api/usePostLogout'
import { showToast } from '@shared/ui/Toast'
import type { IProfileMenuProps } from '../types/IProfileMenuProps'

const useProfileMenu = (props: IProfileMenuProps) => {
  const { data } = props
  const { avatarUrl, displayName, username } = data

  const { isPending: isSigningOut, mutate: postLogout } = usePostLogout()

  const text = useEntitiesText()

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(username)
    } catch {
      showToast({ title: text.header.copyUsernameError, type: 'error' })
      return
    }

    showToast({ title: text.header.usernameCopied, type: 'success' })
  }

  const handleSignOut = () => {
    postLogout(undefined, {
      onError: () => {
        showToast({ title: text.header.signOutError, type: 'error' })
      },
    })
  }

  return {
    avatarUrl,
    displayName,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    text,
    username,
  }
}

export { useProfileMenu }
