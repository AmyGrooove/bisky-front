'use client'

import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import { useAuthorBadge } from './useAuthorBadge'
import st from './AuthorBadge.module.scss'
import type { IAuthorBadgeProps } from '../types/IAuthorBadgeProps'

const AuthorBadge = (props: IAuthorBadgeProps) => {
  const { data, className, isCurrentUser, variant, href } =
    useAuthorBadge(props)

  if (isNil(data)) {
    return null
  }

  return (
    <Link
      className={cn(st.root, st[`root_${variant}`], className, {
        [st.root_currentUser]: isCurrentUser,
      })}
      href={href}
    >
      <Attachment
        className={st.avatar}
        src={data.avatarUrl}
        fallbackIcon="user"
      />
      <Text className={st.name}>{data.displayName}</Text>
    </Link>
  )
}

export { AuthorBadge }
