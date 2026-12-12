import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import { Box } from '@shared/ui/Box'
import { Button } from '@shared/ui/Button'
import { Toast } from '../core/Toast'
import { closeToast } from '../functions/closeToast'
import { showPromiseToast } from '../functions/showPromiseToast'
import { showToast } from '../functions/showToast'
import { updateToast } from '../functions/updateToast'
import { TOAST_MANAGER } from '../static/TOAST_MANAGER'
import { NOTIFICATIONS } from './NOTIFICATIONS'

const meta = {
  title: 'Shared/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 180 } } },
  decorators: [
    (Story) => {
      return (
        <ToastPrimitive.Provider
          limit={3}
          timeout={5000}
          toastManager={TOAST_MANAGER}
        >
          <Story />
          <Toast />
        </ToastPrimitive.Provider>
      )
    },
  ],
} satisfies Meta<typeof Toast>

type TStory = StoryObj<typeof meta>

const DocsPreview: TStory = {
  tags: ['!dev'],
  render: () => {
    const handleShowToast = () => {
      showToast({ title: 'Изменения сохранены', type: 'success' })
    }

    return <Button onClick={handleShowToast}>Показать уведомление</Button>
  },
}

const Types: TStory = {
  render: () => (
    <Box flexWrap="wrap" gap={12}>
      {NOTIFICATIONS.map((notification) => (
        <Button key={notification.type} onClick={() => showToast(notification)}>
          {notification.title}
        </Button>
      ))}
    </Box>
  ),
}

const WithAction: TStory = {
  render: () => {
    const handleShowToast = () => {
      const toastId = showToast({
        action: {
          label: 'Отменить',
          onClick: () => {
            closeToast(toastId)
          },
        },
        description: 'У вас есть несколько секунд на отмену',
        title: 'Элемент удалён',
      })
    }

    return <Button onClick={handleShowToast}>Удалить элемент</Button>
  },
}

const PromiseToast: TStory = {
  render: () => {
    const handleRunPromise = () => {
      const request = new Promise<string>((resolve) => {
        window.setTimeout(() => {
          resolve('Данные обновлены')
        }, 1200)
      })

      void showPromiseToast({
        error: {
          description: 'Повторите попытку позже',
          title: 'Не удалось обновить данные',
          type: 'error',
        },
        loading: {
          description: 'Пожалуйста, подождите',
          title: 'Загрузка',
          type: 'loading',
        },
        promise: request,
        success: (message) => {
          return { description: message, title: 'Готово', type: 'success' }
        },
      })
    }

    return <Button onClick={handleRunPromise}>Обновить данные</Button>
  },
}

const Stack: TStory = {
  render: () => {
    const handleShowStack = () => {
      for (let index = 1; index <= 5; index++) {
        showToast({ title: `Уведомление №${index}` })
      }
    }

    return <Button onClick={handleShowStack}>Показать пять уведомлений</Button>
  },
}

const Update: TStory = {
  render: () => {
    const handleShowToast = () => {
      const toastId = showToast({
        description: 'Пожалуйста, подождите',
        title: 'Обновление профиля',
        type: 'loading',
      })

      window.setTimeout(() => {
        updateToast({
          description: 'Все изменения сохранены',
          title: 'Профиль обновлён',
          toastId,
          type: 'success',
        })
      }, 1200)
    }

    return <Button onClick={handleShowToast}>Обновить уведомление</Button>
  },
}

const LongContent: TStory = {
  render: () => {
    const handleShowToast = () => {
      showToast({
        description:
          'Мы сохранили все изменения. Теперь вы можете поделиться ссылкой или продолжить редактирование коллекции',
        title: 'Все изображения из выбранной папки добавлены в вашу коллекцию',
        type: 'info',
      })
    }

    return (
      <Button onClick={handleShowToast}>Показать длинное уведомление</Button>
    )
  },
}

export {
  DocsPreview,
  Types,
  WithAction,
  PromiseToast,
  Stack,
  Update,
  LongContent,
}
export default meta
