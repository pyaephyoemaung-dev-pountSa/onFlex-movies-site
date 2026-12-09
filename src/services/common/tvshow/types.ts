import type z from "zod"
import type { tvShowValidation, VTvShowResult } from "./schema"

export type ITvShow = z.infer<typeof tvShowValidation>
export type ITvShowResults = z.infer<typeof VTvShowResult.element>