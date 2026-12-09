import { useQuery } from "@tanstack/react-query"
import api from "../api"

const getFeaturedMovies = async () => {
  const response = await api.get('https://api.themoviedb.org/3/movie/popular')
  return response.data
}
export const useFeaturedMoviesQuery = () => useQuery({
  queryKey: ['featured-movies'],
  queryFn: getFeaturedMovies,
  select: (data) => data.results,
})