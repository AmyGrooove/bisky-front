import { useContext } from 'react'
import { getText } from '@shared/functions/utility/getText'
import type {
  ITextCatalog,
  ITextCatalogs,
  TTextParameters,
} from '@shared/types/locale'
import { TEXT_LOCALE_CONTEXT } from '../static/TEXT_LOCALE_CONTEXT'

const useText = <
  TCatalog extends ITextCatalog,
  const TParameters extends TTextParameters = Record<never, never>,
>(
  catalogs: ITextCatalogs<TCatalog, TParameters>,
) => {
  const locale = useContext(TEXT_LOCALE_CONTEXT)

  return getText(catalogs, locale)
}

export { useText }
