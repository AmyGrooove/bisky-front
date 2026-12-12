import { fn } from 'storybook/test'
import type { TMenuItem } from '../types/TMenuItem'

const MENU_ITEMS = [
  { label: 'Просмотреть', icon: 'eye', onSelect: fn() },
  { label: 'Скачать', icon: 'download', onSelect: fn() },
] as const satisfies readonly TMenuItem[]

export { MENU_ITEMS }
