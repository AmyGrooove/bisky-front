import type { TLibraryStatus } from '@entities/userItem/types/TLibraryStatus'

const LIBRARY_STATUSES = [
  'planned',
  'inProgress',
  'completed',
  'dropped',
] as const satisfies readonly TLibraryStatus[]

export { LIBRARY_STATUSES }
