import { useQuery } from '@tanstack/react-query'
import api from '../api'

const getTrendTvShow = async (timeWindow: string) => {
  const response = await api.get(
    `https://api.themoviedb.org/3/trending/tv/${timeWindow}`,
  )
  return response.data
}
export const useTrendTvShowQuery = (timeWindow: string) =>
  useQuery({
    queryKey: ['trendTvShow', timeWindow],
    queryFn: () => getTrendTvShow(timeWindow),
    select: (data) => data.results,
  })
