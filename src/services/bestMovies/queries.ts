import { useQuery } from "@tanstack/react-query"
import api from "../api"

const getBestMovies = async () => {
  const response = await api.get('https://api.themoviedb.org/3/movie/top_rated')
  return response.data
}
export const useBestMoviesQuery = () => useQuery({
  queryKey: ['bestMovies'],
  queryFn: getBestMovies,
  select:(data)=>data.results,
})