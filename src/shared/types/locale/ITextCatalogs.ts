import type { ITextCatalog } from './ITextCatalog'
import type { TTextParameters } from './TTextParameters'

interface ITextCatalogs<
  TCatalog extends ITextCatalog,
  TParameters extends TTextParameters,
> {
  ru: TCatalog
  en: NoInfer<TCatalog>

  parameters?: TParameters
}

export type { ITextCatalogs }
