import { createTranslator } from 'next-intl'
import type { ReactNode } from 'react'
import { isNil } from '@shared/functions/checks/isNil'
import { isString } from '@shared/functions/checks/isString'
import type { ITextProps } from '../../../types/ITextProps'
import st from '../../../core/Text.module.scss'

const renderTextContent = (children: ReactNode, tags: ITextProps['tags']) => {
  if (!isString(children) || isNil(tags)) {
    return children
  }

  const renderers = Object.fromEntries(
    Object.entries(tags).map(([name, { href, onClick, rel, target }]) => [
      name,
      (label: ReactNode) =>
        isNil(href) ? (
          <button className={st.link} onClick={onClick} type="button">
            {label}
          </button>
        ) : (
          <a className={st.link} href={href} rel={rel} target={target}>
            {label}
          </a>
        ),
    ]),
  )
  const translate = createTranslator({
    locale: 'ru',
    messages: { text: children },
    getMessageFallback: () => children,
  })

  return translate.rich('text', renderers)
}

export { renderTextContent }
