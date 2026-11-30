import { getText } from '@shared/functions/utility/getText'
import ROUTES_EN from '../../../static/ROUTES_EN.json'
import ROUTES_RU from '../../../static/ROUTES_RU.json'
import { ROUTES_TEXT_PARAMETERS } from '../../../static/ROUTES_TEXT_PARAMETERS'

const ROUTES_CATALOGS = {
  ru: ROUTES_RU,
  en: ROUTES_EN,
  parameters: ROUTES_TEXT_PARAMETERS,
}

const getRoutesText = (locale?: string) => {
  return getText(ROUTES_CATALOGS, locale)
}

export { getRoutesText }
