import { useText } from '@shared/hooks/useText'
import SHARED_EN from '../static/SHARED_EN.json'
import SHARED_RU from '../static/SHARED_RU.json'
import { SHARED_TEXT_PARAMETERS } from '../static/SHARED_TEXT_PARAMETERS'

const useSharedText = () => {
  return useText({
    ru: SHARED_RU,
    en: SHARED_EN,
    parameters: SHARED_TEXT_PARAMETERS,
  })
}

export { useSharedText }
