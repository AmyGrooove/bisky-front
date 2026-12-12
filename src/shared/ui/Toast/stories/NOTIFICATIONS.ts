import type { IToastProps } from '../types/IToastProps'

const NOTIFICATIONS = [
  { title: 'Успех', type: 'success' },
  { title: 'Информация', description: 'Доступна новая версия', type: 'info' },
  {
    title: 'Внимание',
    description: 'Проверьте заполнение формы',
    type: 'warning',
  },
  {
    title: 'Ошибка',
    description: 'Не удалось сохранить данные',
    type: 'error',
  },
  { title: 'Загрузка', description: 'Подождите немного', type: 'loading' },
] satisfies IToastProps[]

export { NOTIFICATIONS }
