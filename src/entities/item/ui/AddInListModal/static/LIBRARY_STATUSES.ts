import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

const LIBRARY_STATUSES: readonly TLibraryStatus[] = [
  'planned',
  'inProgress',
  'onHold',
  'completed',
  'dropped',
]

export { LIBRARY_STATUSES }
