import api from "#/services/api"
import { useQuery } from "@tanstack/react-query";

const getLatestMovies = async () => {
  const response = await api.get('discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc');
  return response.data
}
export const useLatestMoviesQuery = (enabled = false) => useQuery({
  queryKey: ['latestMovies'],
  queryFn: getLatestMovies,
  enabled:enabled

})