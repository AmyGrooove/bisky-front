import type { IUserItemNormalized } from '@entities/userItem/types/IUserItemNormalized'

type TUserItemBody = Partial<
  Pick<IUserItemNormalized, 'status' | 'isFavorite' | 'rating' | 'note'>
>

export type { TUserItemBody as IUserItemBody }
