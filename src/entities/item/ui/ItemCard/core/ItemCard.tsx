'use client'

import { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Attachment } from '@shared/ui/Attachment'
import { Badge } from '@shared/ui/Badge'
import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import Link from 'next/link'
import { useItemCard } from './useItemCard'
import st from './ItemCard.module.scss'
import type { IItemCardProps } from '../types/IItemCardProps'

const ItemCard = (props: IItemCardProps) => {
  const text = useEntitiesText()
  const {
    className,
    href,
    variant,
    isBig,
    title: itemTitle,
    posterUrl,
    badges,
    edit,
  } = useItemCard(props)

  const title = itemTitle ?? text.item.card.untitled

  return (
    <div className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.main}>
        <div
          className={cn(st.frame, { [st.frame_withPoster]: !isNil(posterUrl) })}
        >
          <Attachment className={st.poster} src={posterUrl} />
          {!isNil(href) && (
            <Link className={st.link} href={href}>
              <Text className={st.accessibleLabel} render={<span />}>
                {title}
              </Text>
            </Link>
          )}
          {!isNil(badges.rating) && (
            <Badge className={st.rating} size={badges.size} variant="secondary">
              <Icon name="star" size={12} />
              <Text className={st.badgeText} render={<span />}>
                {badges.rating}
              </Text>
            </Badge>
          )}
        </div>
        <div className={st.caption}>
          <Text className={st.title} maxLines={2}>
            {title}
          </Text>
          <Button
            className={st.edit}
            onClick={edit.onClick}
            size="small"
            variant={isBig ? 'secondary' : 'ghost'}
          >
            <Icon name={edit.icon} size={16} />
            <Text className={st.accessibleLabel} render={<span />}>
              {edit.isInLibrary
                ? text.item.card.editLibraryEntry
                : text.item.card.addToLibrary}
            </Text>
          </Button>
        </div>
      </div>
      <div className={st.badges}>
        {!isNil(badges.episodeProgress) && (
          <Badge size={badges.size}>
            <Text className={st.badgeText} render={<span />}>
              {badges.episodeProgress}
            </Text>
          </Badge>
        )}
        {!isNil(badges.status) && (
          <Badge size={badges.size} variant="secondary">
            <Text className={st.badgeText} render={<span />}>
              {text.userItem.status[badges.status]}
            </Text>
          </Badge>
        )}
        {!isNil(badges.repeatCount) && (
          <Badge size={badges.size} variant="secondary">
            <Icon name="history" size={12} />
            <Text className={st.badgeText} render={<span />}>
              {badges.repeatCount}
            </Text>
          </Badge>
        )}
        {!isNil(badges.relation) && (
          <Badge size={badges.size} variant="outlined">
            <Text className={st.badgeText} render={<span />}>
              {badges.relation}
            </Text>
          </Badge>
        )}
      </div>
    </div>
  )
}

export { ItemCard }
