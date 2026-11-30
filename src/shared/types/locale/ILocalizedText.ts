import type { TranslationValues } from 'next-intl'

interface ILocalizedText {
  [key: string]:
    string | ILocalizedText | ((values: TranslationValues) => string)
}

export type { ILocalizedText }
