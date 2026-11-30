import type { ITextCatalog } from './ITextCatalog'
import type { TTextParameters, TTextValues } from './TTextParameters'

type TLocalizedText<
  TCatalog extends ITextCatalog,
  TParameters extends TTextParameters,
  TPrefix extends string = '',
> = {
  [TKey in keyof TCatalog & string]: TCatalog[TKey] extends ITextCatalog
    ? TLocalizedText<TCatalog[TKey], TParameters, `${TPrefix}${TKey}.`>
    : `${TPrefix}${TKey}` extends keyof TParameters
      ? (values: TTextValues<TParameters[`${TPrefix}${TKey}`]>) => string
      : string
}

export type { TLocalizedText }
