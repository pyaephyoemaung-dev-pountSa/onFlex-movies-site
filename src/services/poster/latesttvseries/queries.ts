import api from "#/services/api";
import { useQuery } from "@tanstack/react-query";

const getLatestTvSeries = async () => {
  const response = await api.get('https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc')
  return response.data;
}
export const useLatestTvSeriesQuery = (enabled = false) => useQuery({
  queryKey: ['latestTvSeries'],
  queryFn: getLatestTvSeries,
  enabled:enabled
});