const ENTITIES_TEXT_PARAMETERS = {
  'collection.card.itemCount': { count: 'number' },
  'collection.card.viewerRating': { rating: 'number' },
  'footer.copyright': { brand: 'string', year: 'number' },
  'item.circleViews.total': { count: 'number' },
} as const

export { ENTITIES_TEXT_PARAMETERS }
