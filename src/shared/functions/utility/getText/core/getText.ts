import { createTranslator } from 'next-intl'
import { isNil } from '@shared/functions/checks/isNil'
import { isString } from '@shared/functions/checks/isString'
import type {
  ILocalizedText,
  ITextCatalog,
  ITextCatalogs,
  TLocalizedText,
  TTextParameters,
} from '@shared/types/locale'

const LOCALIZED_CATALOGS = {
  ru: new WeakMap<object, ILocalizedText>(),
  en: new WeakMap<object, ILocalizedText>(),
}

const localizeCatalog = (
  catalogs: ITextCatalogs<ITextCatalog, TTextParameters>,
  locale: keyof typeof LOCALIZED_CATALOGS,
) => {
  const { parameters = {} } = catalogs

  const bindMessages = (branch: ITextCatalog, prefix = ''): ILocalizedText => {
    return Object.fromEntries<ILocalizedText[string]>(
      Object.entries(branch).map(([key, message]) => {
        const path = `${prefix}${key}`

        if (!isString(message)) {
          return [key, bindMessages(message, `${path}.`)]
        }

        if (!Object.hasOwn(parameters, path)) {
          return [key, message]
        }

        const translate = createTranslator({ locale, messages: { message } })
        return [key, translate.bind(undefined, 'message')]
      }),
    )
  }

  return bindMessages(catalogs[locale])
}

const getText = <
  TCatalog extends ITextCatalog,
  const TParameters extends TTextParameters = Record<never, never>,
>(
  catalogs: ITextCatalogs<TCatalog, TParameters>,
  language = globalThis.document?.documentElement.lang,
) => {
  const locale = language === 'en' ? 'en' : 'ru'
  const cache = LOCALIZED_CATALOGS[locale]
  let text = cache.get(catalogs)

  if (isNil(text)) {
    text = localizeCatalog(catalogs, locale)
    cache.set(catalogs, text)
  }

  return text as TLocalizedText<TCatalog, TParameters>
}

export { getText }
