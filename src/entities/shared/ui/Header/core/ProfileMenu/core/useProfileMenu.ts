import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { usePostLogout } from '@entities/userSession/api/usePostLogout'
import { useViewportType } from '@shared/hooks/useViewportType'
import { showToast } from '@shared/ui/Toast'
import type { IProfileMenuProps } from '../types/IProfileMenuProps'

const useProfileMenu = (props: IProfileMenuProps) => {
  const { data } = props

  const { isPending: isSigningOut, mutate: postLogout } = usePostLogout()

  const text = useEntitiesText()
  const viewport = useViewportType()

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText(data.username)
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
    data,
    viewport,
    handleCopyUsername,
    handleSignOut,
    isSigningOut,
    text,
  }
}

export { useProfileMenu }
