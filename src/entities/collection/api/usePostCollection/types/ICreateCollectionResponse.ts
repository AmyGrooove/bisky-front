import type { ICollectionNormalized } from '@entities/collection/types/ICollectionNormalized'

type TCreateCollectionResponse = Pick<ICollectionNormalized, 'collectionId'>

export type { TCreateCollectionResponse as ICreateCollectionResponse }
