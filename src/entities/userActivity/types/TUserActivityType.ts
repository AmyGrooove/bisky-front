type TUserActivityType =
  | 'library.itemAdded'
  | 'library.statusChanged'
  | 'library.ratingChanged'
  | 'library.favoriteChanged'
  | 'collectionFollow'
  | 'collectionRating'
  | 'collectionFavorite'
  | 'collectionCreated'
  | 'collectionUpdated'

export type { TUserActivityType }
