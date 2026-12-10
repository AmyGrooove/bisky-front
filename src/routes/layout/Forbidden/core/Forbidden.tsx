'use client'

import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'

import { useForbidden } from './useForbidden'
import st from './Forbidden.module.scss'

const Forbidden = () => {
  const { handleGoToMainClick, text } = useForbidden()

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
            {text.pages.forbidden.title}
          </Text>
          <Text className={st.code}>403</Text>
        </Box>
        <Button className={st.button} onClick={handleGoToMainClick} size="big">
          {text.pages.forbidden.goToMain}
        </Button>
      </Box>
    </Box>
  )
}

export { Forbidden }
