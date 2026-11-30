'use client'

import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

import { useUnauthorized } from './useUnauthorized'
import st from './Unauthorized.module.scss'

const Unauthorized = () => {
  const text = useRoutesText()
  const { handleAuthorizeClick, handleGoToMainClick } = useUnauthorized()

  return (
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
          <Text fontSize={32} render={<h1 />} weight={700}>
            {text.pages.unauthorized.title}
          </Text>
          <Text className={st.code} fontSize={32} weight={700}>
            401
          </Text>
        </Box>
        <Button
          className={st.button}
          onClick={handleAuthorizeClick}
          size="large"
        >
          {text.pages.unauthorized.authorize}
        </Button>
        <Button
          className={st.button}
          onClick={handleGoToMainClick}
          size="large"
        >
          {text.pages.unauthorized.goToMain}
        </Button>
      </Box>
    </Box>
  )
}

export { Unauthorized }
