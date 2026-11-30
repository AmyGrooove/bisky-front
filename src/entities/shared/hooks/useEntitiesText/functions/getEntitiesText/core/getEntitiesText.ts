import { getText } from '@shared/functions/utility/getText'
import ENTITIES_EN from '../../../static/ENTITIES_EN.json'
import ENTITIES_RU from '../../../static/ENTITIES_RU.json'
import { ENTITIES_TEXT_PARAMETERS } from '../../../static/ENTITIES_TEXT_PARAMETERS'

const ENTITIES_CATALOGS = {
  ru: ENTITIES_RU,
  en: ENTITIES_EN,
  parameters: ENTITIES_TEXT_PARAMETERS,
}

const getEntitiesText = (locale?: string) => {
  return getText(ENTITIES_CATALOGS, locale)
}

export { getEntitiesText }
