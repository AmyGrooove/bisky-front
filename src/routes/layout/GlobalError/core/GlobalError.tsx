import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

import { useGlobalError } from './useGlobalError'
import st from './GlobalError.module.scss'

import type { IGlobalErrorProps } from '../types/IGlobalErrorProps'

const GlobalError = (props: IGlobalErrorProps) => {
  const text = useRoutesText()
  const { handleGoToMainClick, handleReloadPageClick } = useGlobalError(props)

  return (
    <html lang="ru">
      <body>
        <Box
          alignItems="center"
          justifyContent="center"
          render={<main />}
          className={st.root}
        >
          <Box
            alignItems="center"
            className={st.content}
            flexDirection="column"
            gap={16}
          >
            <Box alignItems="center" gap={12}>
              <Text className={st.title} render={<h1 />}>
                {text.pages.serverError.title}
              </Text>
              <Text className={st.code}>500</Text>
            </Box>
            <Text className={st.description} render={<p />}>
              {text.pages.serverError.description}
            </Text>
            <Button
              className={st.button}
              onClick={handleReloadPageClick}
              size="big"
            >
              {text.pages.serverError.reload}
            </Button>
            <Button
              className={st.button}
              onClick={handleGoToMainClick}
              size="big"
            >
              {text.pages.serverError.goToMain}
            </Button>
          </Box>
        </Box>
      </body>
    </html>
  )
}

export { GlobalError }
