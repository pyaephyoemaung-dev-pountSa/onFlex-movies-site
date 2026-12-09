import { useQuery } from '@tanstack/react-query'
import api from '../api'

const getTrendMovies = async (timeWindow: string) => {
  const response = await api.get(
    `https://api.themoviedb.org/3/trending/movie/${timeWindow}`,
  )
  return response.data
}
export const useTrendMoviesQuery = (timeWindow: string) =>
  useQuery({
    queryKey: ['trend-movie', timeWindow],
    queryFn: () => getTrendMovies(timeWindow),
    select: (data) => data.results,
  })
