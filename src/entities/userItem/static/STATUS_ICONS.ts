import type { TIconName } from '@shared/ui/Icon'

import type { TLibraryStatus } from '../types/TLibraryStatus'

const STATUS_ICONS = {
  planned: 'cassetteTape',
  inProgress: 'play',
  completed: 'check',
  dropped: 'bookMinus',
  rewatched: 'rotateCcw',
  remove: 'eyeOff',
} as const satisfies Partial<
  Record<TLibraryStatus | 'rewatched' | 'remove', TIconName>
>

export { STATUS_ICONS }
