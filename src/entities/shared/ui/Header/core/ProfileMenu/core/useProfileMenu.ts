import { DICTIONARY } from '@entities/services/static/DICTIONARY'
import { usePostLogout } from '@entities/userSession/api/usePostLogout'
import { showToast } from '@shared/ui/Toast'
import type { IProfileMenuProps } from '../types/IProfileMenuProps'

const useProfileMenu = (props: IProfileMenuProps) => {
  const { user } = props
  const { avatarUrl, displayName, username } = user

  const { isPending: isSigningOut, mutate: postLogout } = usePostLogout()

  const {
    copyUsername,
    copyUsernameError,
    signOut,
    signOutError,
    usernameCopied,
  } = DICTIONARY.header

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(username)
    } catch {
      showToast({ title: copyUsernameError, type: 'error' })
      return
    }

    showToast({ title: usernameCopied, type: 'success' })
  }

  const handleSignOut = () => {
    postLogout(undefined, {
      onError: () => {
        showToast({ title: signOutError, type: 'error' })
      },
    })
  }

  return {
    avatarUrl,
    copyUsername,
    displayName,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    signOut,
    username,
  }
}

export { useProfileMenu }
