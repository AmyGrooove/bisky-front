import type { z } from 'zod'

import type { getAuthModalSchema } from '../schemas/getAuthModalSchema'
import type { TAuthModalStep } from './TAuthModalStep'

type TAuthModalInput<TStep extends TAuthModalStep = TAuthModalStep> = z.input<
  ReturnType<typeof getAuthModalSchema<TStep>>
>

export type { TAuthModalInput }
