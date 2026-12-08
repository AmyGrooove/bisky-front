import { Separator } from '@shared/ui/Separator'
import { Text } from '@shared/ui/Text'
import { SUPPORT_EMAIL } from '../static/SUPPORT_EMAIL'
import { SUPPORT_SOCIAL_ICONS } from '../static/SUPPORT_SOCIAL_ICONS'
import { useSupportModal } from './useSupportModal'
import st from './SupportModal.module.scss'

const SupportModal = () => {
  const { copyright, documents } = useSupportModal()

  return (
    <div className={st.root} data-color-theme="bisky">
      <nav className={st.documents}>
        {documents.map(({ href, label }) => (
          <Text
            className={st.document}
            key={href}
            render={<a href={href} target="_blank" rel="noreferrer" />}
          >
            {label}
          </Text>
        ))}
      </nav>
      <div className={st.divider}>
        <Separator />
      </div>
      <div className={st.contacts}>
        <Text className={st.copyright} render={<small />}>
          {copyright}
        </Text>
        <Text
          className={st.email}
          render={<a href={`mailto:${SUPPORT_EMAIL}`} />}
        >
          {SUPPORT_EMAIL}
        </Text>
        <div className={st.socials}>
          {SUPPORT_SOCIAL_ICONS.map(({ name, path, transform, fillRule }) => (
            <svg className={st.icon} key={name} viewBox="0 0 32 32">
              <title>{name}</title>
              <path d={path} transform={transform} fillRule={fillRule} />
            </svg>
          ))}
        </div>
      </div>
    </div>
  )
}

export { SupportModal }
