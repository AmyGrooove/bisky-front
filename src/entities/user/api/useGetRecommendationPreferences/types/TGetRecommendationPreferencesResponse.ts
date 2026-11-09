interface IRecommendationPreferenceResponse {
  tagId: string
  weight: number
}

type TGetRecommendationPreferencesResponse = IRecommendationPreferenceResponse[]

export type { TGetRecommendationPreferencesResponse }
