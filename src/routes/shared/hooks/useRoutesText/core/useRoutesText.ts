import { useText } from '@shared/hooks/useText'
import ROUTES_EN from '../static/ROUTES_EN.json'
import ROUTES_RU from '../static/ROUTES_RU.json'
import { ROUTES_TEXT_PARAMETERS } from '../static/ROUTES_TEXT_PARAMETERS'

const ROUTES_CATALOGS = {
  ru: ROUTES_RU,
  en: ROUTES_EN,
  parameters: ROUTES_TEXT_PARAMETERS,
}

const useRoutesText = () => {
  return useText(ROUTES_CATALOGS)
}

export { useRoutesText }
