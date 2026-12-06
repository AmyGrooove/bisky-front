import { z } from 'zod'

import type { useEntitiesText } from '@entities/shared/hooks/useEntitiesText'
import type { TAuthModalStep } from '../types/TAuthModalStep'

const getAuthModalSchema = <TStep extends TAuthModalStep>(
  step: TStep,
  messages: ReturnType<typeof useEntitiesText>['authModal']['errors'],
) => {
  const emailSchema = z
    .string()
    .trim()
    .toLowerCase()
    .includes('@', { error: messages.email })
    .max(254, { error: messages.email })

  const usernameSchema = z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_]+$/, messages.username)

  const passwordSchema = z
    .string()
    .refine(
      (value) =>
        [...value].length >= 8 && new TextEncoder().encode(value).length <= 72,
      messages.password,
    )

  const codeSchema = z.string().regex(/^\d{6}$/, messages.code)

  const schemas = {
    start: z.object({ username: usernameSchema }),
    password: z.object({ username: usernameSchema, password: passwordSchema }),
    email: z.object({ email: emailSchema }),
    resetCode: z.object({ code: codeSchema }),
    newPassword: z
      .object({
        email: emailSchema,
        code: codeSchema,
        newPassword: passwordSchema,
        confirmPassword: z.string(),
      })
      .refine(
        ({ newPassword, confirmPassword }) => newPassword === confirmPassword,
        {
          error: messages.passwordMismatch,
          path: ['confirmPassword'],
        },
      ),
  }

  return schemas[step]
}

export { getAuthModalSchema }
