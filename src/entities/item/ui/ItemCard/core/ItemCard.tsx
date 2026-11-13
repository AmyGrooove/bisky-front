'use client'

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
  const { className, href, variant, isBig, title, posterUrl, badges, edit } =
    useItemCard(props)

  return (
    <div className={cn(st.root, st[`root_${variant}`], className)}>
      <div className={st.main}>
        <div className={st.frame}>
          {isNil(posterUrl) ? (
            <Icon className={st.placeholder} name="imageOff" size={32} />
          ) : (
            <Attachment className={st.poster} src={posterUrl} />
          )}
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
              <Text fontSize={12} render={<span />}>
                {badges.rating}
              </Text>
            </Badge>
          )}
        </div>
        <div className={st.caption}>
          <Text
            className={st.title}
            fontSize={isBig ? 16 : 12}
            maxLines={2}
            weight={700}
          >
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
              {edit.label}
            </Text>
          </Button>
        </div>
      </div>
      <div className={st.badges}>
        {!isNil(badges.episodeProgress) && (
          <Badge size={badges.size}>
            <Text fontSize={12} render={<span />}>
              {badges.episodeProgress}
            </Text>
          </Badge>
        )}
        {!isNil(badges.status) && (
          <Badge size={badges.size} variant="secondary">
            <Text fontSize={12} render={<span />}>
              {badges.status}
            </Text>
          </Badge>
        )}
        {!isNil(badges.repeatCount) && (
          <Badge size={badges.size} variant="secondary">
            <Icon name="history" size={12} />
            <Text fontSize={12} render={<span />}>
              {badges.repeatCount}
            </Text>
          </Badge>
        )}
        {!isNil(badges.relation) && (
          <Badge size={badges.size} variant="outlined">
            <Text fontSize={12} render={<span />}>
              {badges.relation}
            </Text>
          </Badge>
        )}
      </div>
    </div>
  )
}

export { ItemCard }
