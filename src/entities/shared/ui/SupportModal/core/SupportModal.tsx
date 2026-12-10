import { SUPPORT_EMAIL } from '@entities/shared/static/SUPPORT_EMAIL'
import { SUPPORT_SOCIALS } from '@entities/shared/static/SUPPORT_SOCIALS'
import { Icon } from '@shared/ui/Icon'
import { Separator } from '@shared/ui/Separator'
import { Text } from '@shared/ui/Text'
import { useSupportModal } from './useSupportModal'
import st from './SupportModal.module.scss'

const SupportModal = () => {
  const { copyrightYear, documents, handleSocialClick, text } =
    useSupportModal()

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
          {text.footer.copyright({
            brand: text.brand.name,
            year: copyrightYear,
          })}
        </Text>
        <Text
          className={st.email}
          render={<a href={`mailto:${SUPPORT_EMAIL}`} />}
        >
          {SUPPORT_EMAIL}
        </Text>
        <div className={st.socials}>
          {SUPPORT_SOCIALS.map(({ href, icon, label }) => (
            <a
              aria-disabled={href === '#' || undefined}
              className={st.social}
              href={href}
              key={icon}
              onClick={handleSocialClick}
              title={label}
            >
              <Icon name={icon} size={32} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export { SupportModal }
