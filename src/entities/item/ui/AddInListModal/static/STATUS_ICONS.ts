import type { TIconName } from '@shared/ui/Icon'

import type { LIBRARY_STATUSES } from './LIBRARY_STATUSES'

const STATUS_ICONS = {
  planned: 'eye',
  inProgress: 'play',
  completed: 'check',
  dropped: 'book',
} as const satisfies Record<(typeof LIBRARY_STATUSES)[number], TIconName>

export { STATUS_ICONS }
