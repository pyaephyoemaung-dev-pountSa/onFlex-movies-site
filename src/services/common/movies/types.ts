import type z from "zod"
import type { moviesValidation, VMoviesResults } from "./schema"

export type ILatestMovies = z.infer<typeof moviesValidation>
export type IMoviesResults = z.infer<typeof VMoviesResults.element>