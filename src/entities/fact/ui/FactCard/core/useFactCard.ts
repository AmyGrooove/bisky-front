import { isEmptyString } from '@shared/functions/checks/isEmptyString'
import { isNil } from '@shared/functions/checks/isNil'
import type { TTextFontSize } from '@shared/ui/Text'
import type { IFactCardProps } from '../types/IFactCardProps'

const useFactCard = (props: IFactCardProps) => {
  const { data, className, variant = 'big' } = props

  const { text, author } = data
  const translations = typeof text === 'string' ? undefined : text
  const { ru, en } = translations ?? {}
  const isRussianTextAvailable = !isNil(ru) && !isEmptyString(ru)
  const content =
    typeof text === 'string' ? text : isRussianTextAvailable ? ru : en
  const language = isNil(translations)
    ? undefined
    : isRussianTextAvailable
      ? 'ru'
      : 'en'
  const isTextMissing = isNil(content) || isEmptyString(content)

  const isBig = variant === 'big'
  const fontSize: TTextFontSize = isBig ? 16 : 12
  const authorVariant: 'small' | 'medium' = isBig ? 'medium' : 'small'

  return {
    author,
    authorVariant,
    className,
    content,
    fontSize,
    isBig,
    isTextMissing,
    language,
  }
}

export { useFactCard }
