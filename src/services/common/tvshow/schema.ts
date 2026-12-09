import z from 'zod'

export const VTvShowResult = z.array(
  z.object({
    adult: z.boolean(),
    backdrop_path: z.string(),
    genre_ids: z.array(z.number()),
    id: z.number(),
    title: z.string(),
    original_language: z.string(),
    original_title: z.string(),
    overview: z.string(),
    popularity: z.number(),
    poster_path: z.string(),
    release_date: z.string(),
    softcore: z.boolean(),
    video: z.boolean(),
    vote_average: z.number(),
    vote_count: z.number(),
    original_name: z.string().nullish(),
    name: z.string().nullish(),
    first_air_date: z.string().nullish(),
  }),
)

export const tvShowValidation = z.object({
  page: z.number(),
  results: VTvShowResult,
})
