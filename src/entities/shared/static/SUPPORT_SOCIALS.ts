import type { TIconName } from '@shared/ui/Icon'

const SUPPORT_SOCIALS = [
  { icon: 'telegram', label: 'Telegram', href: '#' },
  { icon: 'discord', label: 'Discord', href: '#' },
  { icon: 'vk', label: 'VK', href: '#' },
  { icon: 'boosty', label: 'Boosty', href: '#' },
] as const satisfies readonly { icon: TIconName; label: string; href: string }[]

export { SUPPORT_SOCIALS }
