import { MiniLogo } from '@entities/shared/ui/MiniLogo'
import { isNil } from '@shared/functions/checks/isNil'
import { cn } from '@shared/functions/utility/cn'
import { Button } from '@shared/ui/Button'
import { Reveal } from '@shared/ui/Reveal'
import { Text } from '@shared/ui/Text'

import st from './AuthTab.module.scss'
import type { IAuthTabProps } from '../types/IAuthTabProps'
import { useAuthTab } from './useAuthTab'
import { SectionLabel } from '@shared/ui/SectionLabel'

const AuthTab = (props: IAuthTabProps) => {
  const {
    children,
    errors,
    footer,
    handleSubmit,
    isBusy,
    isLoading,
    onBack,
    submitLabel,
    title,
  } = useAuthTab(props)

  return (
    <form className={st.root} noValidate onSubmit={handleSubmit}>
      {!isNil(title) && (
        <SectionLabel className={st.header} onBack={onBack}>
          {title}
        </SectionLabel>
      )}

      <MiniLogo
        size="big"
        isOnlyIcon
        isDisabled
        className={cn({
          [st.logo_loading]: isLoading,
          [st.logo_error]: !isLoading && errors.length > 0,
        })}
      />

      <div className={st.body}>
        <Reveal>
          {errors.length > 0 && (
            <div className={st.errors}>
              {errors.map((error) => (
                <Text key={error} className={st.error}>
                  {error}
                </Text>
              ))}
            </div>
          )}
        </Reveal>

        <div className={st.children}>{children}</div>
      </div>

      {!isNil(submitLabel) && (
        <Button
          type="submit"
          size="big"
          className={st.submitButton}
          isDisabled={isBusy}
          isLoading={isLoading}
        >
          {submitLabel}
        </Button>
      )}

      {!isNil(footer) && <div className={st.footer}>{footer}</div>}
    </form>
  )
}

export { AuthTab }
