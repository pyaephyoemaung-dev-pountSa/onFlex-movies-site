import { z } from 'zod'

export const VTvresult = z.array(
  z.object({
    adult: z.boolean(),
    backdrop_path: z.string().nullable(),
    genre_ids: z.array(z.number()),
    id: z.number(),
    origin_country: z.array(z.string()),
    original_language: z.string(),
    original_name: z.string(),
    overview: z.string(),
    popularity: z.number(),
    poster_path: z.string().nullable(),
    first_air_date: z.string(),
    softcore: z.boolean().optional(),
    name: z.string(),
    vote_average: z.number(),
    vote_count: z.number(),
  }),
)

export const latestTvSeriesValidation = z.object({
  page: z.number(),
  results: VTvresult,
  total_pages: z.number().optional(),
  total_results: z.number().optional(),
})
