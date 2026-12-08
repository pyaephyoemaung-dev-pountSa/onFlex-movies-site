import type z from "zod";
import type { latestTvSeriesValidation, VTvresult } from "./schema";

export type ILatestTvSeries = z.infer<typeof latestTvSeriesValidation>
export type ITvResult = z.infer<typeof VTvresult.element>