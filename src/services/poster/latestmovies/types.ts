import type z from "zod";
import type { latestMoviesValidation, VResults } from "./schema";

export type ILatestMovies = z.infer<typeof latestMoviesValidation>
export type IMoviesResults = z.infer<typeof VResults.element>