import { cookies } from 'next/headers'
import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'

export default getRequestConfig(async () => {
  const savedLocale = (await cookies()).get('locale')?.value
  const locale = hasLocale(['ru', 'en'], savedLocale) ? savedLocale : 'ru'

  return { locale }
})
