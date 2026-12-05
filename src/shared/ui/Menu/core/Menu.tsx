import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Dropdown } from '@shared/ui/Dropdown'
import { Icon } from '@shared/ui/Icon'
import { Text } from '@shared/ui/Text'
import { useMenu } from './useMenu'
import st from './Menu.module.scss'
import type { IMenuProps } from '../types/IMenuProps'

const Menu = (props: IMenuProps) => {
  const {
    align,
    children,
    className,
    handleDropdownOpenChange,
    handleItemSelect,
    isIconAtEnd,
    isOpen,
    items,
    keyboard,
    side,
  } = useMenu(props)

  return (
    <span className={st.root} onKeyDown={keyboard.handleTriggerKeyDown}>
      <Dropdown
        align={align}
        className={cn(st.popup, className)}
        content={
          <ul
            className={cn(st.list, { [st.list_iconEnd]: isIconAtEnd })}
            onKeyDown={keyboard.handleMenuKeyDown}
          >
            {items.map((item, index) => {
              const { href, icon, isActive = false, isDisabled, label } = item
              const isLink = !isNil(href)
              const Item = isLink ? 'a' : 'button'

              return (
                <li key={`${label}:${index}`}>
                  <Item
                    className={cn(st.item, {
                      [st.item_active]: isActive,
                      [st.item_unavailable]: !isLink && isDisabled,
                    })}
                    disabled={isDisabled}
                    href={href}
                    onClick={() => handleItemSelect(item)}
                    onFocus={() => keyboard.handleItemFocus(index)}
                    tabIndex={index === keyboard.tabIndexItem ? 0 : -1}
                    type={isLink ? undefined : 'button'}
                  >
                    {!isNil(icon) && (
                      <Icon className={st.icon} name={icon} size={20} />
                    )}
                    <Text className={st.label} render={<span />} weight={700}>
                      {label}
                    </Text>
                  </Item>
                </li>
              )
            })}
          </ul>
        }
        isOpen={isOpen}
        onOpenChange={handleDropdownOpenChange}
        side={side}
      >
        {children}
      </Dropdown>
    </span>
  )
}

export { Menu }
