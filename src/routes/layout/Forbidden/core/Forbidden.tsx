'use client'

import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Text } from '@shared/ui/Text'
import { useRoutesText } from '@routes/shared/hooks/useRoutesText'

import { useForbidden } from './useForbidden'
import st from './Forbidden.module.scss'

const Forbidden = () => {
  const text = useRoutesText()
  const { handleGoToMainClick } = useForbidden()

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
            {text.pages.forbidden.title}
          </Text>
          <Text className={st.code} fontSize={32} weight={700}>
            403
          </Text>
        </Box>
        <Button
          className={st.button}
          onClick={handleGoToMainClick}
          size="large"
        >
          {text.pages.forbidden.goToMain}
        </Button>
      </Box>
    </Box>
  )
}

export { Forbidden }
