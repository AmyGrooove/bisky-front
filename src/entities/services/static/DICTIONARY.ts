import type { TUserItemStatus } from '@entities/userItem/types/TUserItemStatus'

const DICTIONARY = {
  authModal: {
    title: 'Вход в аккаунт',
    fields: {
      username: 'Имя аккаунта',
      password: 'Пароль',
      accessCode: 'Секретный код',
      email: 'Электронная почта',
      code: 'Код из письма',
      newPassword: 'Новый пароль',
    },
    actions: {
      signIn: 'Войти',
      signInWithCode: 'Войти по секретному коду',
      signInWithPassword: 'Войти по паролю',
      forgotPassword: 'Забыли пароль?',
      sendCode: 'Отправить код',
      resendCode: 'Отправить код ещё раз',
      changeEmail: 'Изменить почту',
      resetPassword: 'Сохранить новый пароль',
    },
    messages: {
      accessCode: 'Введите секретный код, который вы получили при регистрации.',
      recover: 'Введите почту, привязанную к аккаунту.',
      confirmation: 'Если к аккаунту привязана эта почта, на неё придёт код.',
      resend: 'Повторная отправка доступна через минуту после запроса.',
      passwordReset: 'Пароль изменён. Войдите с новым паролем.',
    },
    errors: {
      username: 'Введите имя аккаунта. Допустимы латинские буквы, цифры и «_».',
      password: 'Введите пароль длиной от 8 символов и не более 72 байт.',
      accessCode: 'Введите 32 символа секретного кода.',
      email: 'Введите корректный адрес электронной почты.',
      code: 'Введите 6 цифр из письма.',
      loginPassword: 'Неверное имя аккаунта или пароль.',
      loginCode: 'Секретный код недействителен.',
      resetCode: 'Код из письма неверный или больше не действует.',
      rateLimit: 'Слишком много запросов. Попробуйте чуть позже.',
      request: 'Не удалось выполнить запрос. Попробуйте ещё раз.',
    },
  },
  noAuthorizeModal: {
    title: 'Вход и регистрация',
    actions: {
      signIn: 'Войти в аккаунт',
      register: 'Создать аккаунт',
      continue: 'Продолжить',
    },
    messages: {
      signInRequired: 'Войдите или создайте аккаунт, чтобы продолжить.',
      saveCredentials:
        'Аккаунт создан. Сохраните секретный код, чтобы использовать его для входа.',
      registrationError: 'Не удалось создать аккаунт. Попробуйте ещё раз.',
    },
  },
  bar: {
    home: 'Главная',
  },
  brand: {
    name: 'Bisky',
  },
  collection: {
    card: {
      untitled: 'Подборка без названия',
      itemCount: { one: 'тайтл', few: 'тайтла', many: 'тайтлов' },
      averageRating: 'Средняя оценка',
      viewerRating: 'Моя оценка',
    },
  },
  footer: {
    apiDocsLabel: 'Документация API',
    rightsReserved: 'Все права защищены',
  },
  header: {
    accountUnavailable: 'Не удалось загрузить аккаунт',
    retry: 'Повторить',
    copyUsername: 'Скопировать имя аккаунта',
    copyUsernameError: 'Не удалось скопировать имя аккаунта',
    signOut: 'Выйти',
    signOutError: 'Не удалось выйти из аккаунта',
    usernameCopied: 'Имя аккаунта скопировано',
  },
  mobileHeader: {
    home: 'Главная',
  },
  item: {
    addInListModal: {
      title: 'Статус в библиотеке',
      currentStatus: 'Текущий статус',
      noStatuses: 'Нет доступных вариантов статуса.',
      remove: 'Удалить запись из библиотеки',
      loading: 'Загружаем статус в библиотеке…',
      loadError: 'Не удалось загрузить статус в библиотеке.',
      retry: 'Повторить',
      authorizationRequired:
        'Войдите или создайте аккаунт для работы с библиотекой.',
      authorize: 'Вход и регистрация',
      saving: 'Обновляем библиотеку…',
      saved: 'Статус в библиотеке сохранён',
      removed: 'Запись удалена из библиотеки',
      statusUnavailable: 'Этот статус сейчас недоступен для тайтла.',
      saveError: 'Не удалось обновить библиотеку.',
    },
    card: {
      untitled: 'Без названия',
      editLibraryEntry: 'Изменить запись в библиотеке',
      addToLibrary: 'Добавить в библиотеку',
    },
    circleViews: {
      loading: 'Загрузка распределения по статусам',
      total: 'Всего записей в библиотеках',
    },
  },
  userItem: {
    status: {
      planned: 'Запланировано',
      inProgress: 'В процессе',
      onHold: 'Отложено',
      completed: 'Завершено',
      dropped: 'Брошено',
      skipped: 'Пропущено',
      blocked: 'Заблокировано',
    } satisfies Record<TUserItemStatus, string>,
  },
} as const

export { DICTIONARY }
