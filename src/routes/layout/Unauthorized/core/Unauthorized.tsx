'use client'

import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'

import { useUnauthorized } from './useUnauthorized'
import st from './Unauthorized.module.scss'

const Unauthorized = () => {
  const { handleAuthorizeClick, handleGoToMainClick, text } = useUnauthorized()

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
          <Text className={st.title} render={<h1 />}>
            {text.pages.unauthorized.title}
          </Text>
          <Text className={st.code}>401</Text>
        </Box>
        <Button className={st.button} onClick={handleAuthorizeClick} size="big">
          {text.pages.unauthorized.authorize}
        </Button>
        <Button className={st.button} onClick={handleGoToMainClick} size="big">
          {text.pages.unauthorized.goToMain}
        </Button>
      </Box>
    </Box>
  )
}

export { Unauthorized }
