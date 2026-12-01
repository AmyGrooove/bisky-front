import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Button } from '@shared/ui/Button'
import { Icon } from '@shared/ui/Icon'
import { Menu } from '@shared/ui/Menu'
import { Text } from '@shared/ui/Text'
import { useSectionLabel } from './useSectionLabel'
import st from './SectionLabel.module.scss'
import type { ISectionLabelProps } from '../types/ISectionLabelProps'

const SectionLabel = (props: ISectionLabelProps) => {
  const { children, className, handleBack, icon, items, text } =
    useSectionLabel(props)

  return (
    <div className={cn(st.root, className)}>
      <Button className={st.back} onClick={handleBack} variant="ghost">
        <Icon name="chevronLeft" size={28} />
        <Text className={st.labelHidden} render={<span />}>
          {text.common.back}
        </Text>
      </Button>
      <div className={st.heading}>
        {!isNil(icon) && <Icon name={icon} size={24} />}
        <Text className={st.title} fontSize={24} render={<h2 />} weight={700}>
          {children}
        </Text>
      </div>
      {items.length > 0 && (
        <Menu align="end" items={items}>
          <button className={st.control} type="button">
            <Icon name="ellipsis" size={28} />
            <Text className={st.labelHidden} render={<span />}>
              {text.common.moreActions}
            </Text>
          </button>
        </Menu>
      )}
    </div>
  )
}

export { SectionLabel }
