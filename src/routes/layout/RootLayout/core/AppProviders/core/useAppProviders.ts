import type { IAppProvidersProps } from '../types/IAppProvidersProps'

const useAppProviders = (props: IAppProvidersProps) => {
  const { children, locale } = props

  return { children, locale }
}

export { useAppProviders }
