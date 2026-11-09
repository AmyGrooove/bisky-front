interface IRecommendationPreference {
  tagId: string
  weight: number
}

type TRecommendationPreferencesBody = readonly IRecommendationPreference[]
type TPatchRecommendationPreferencesResponse = IRecommendationPreference[]

export type {
  TRecommendationPreferencesBody,
  TPatchRecommendationPreferencesResponse,
}
