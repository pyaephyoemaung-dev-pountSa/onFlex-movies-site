import { useQuery } from '@tanstack/react-query'
import api from '../api'

const getTvShow = async () => {
  const response = await api.get('https://api.themoviedb.org/3/tv/top_rated')
  return response.data
}
export const useTvShowQuery = () =>
  useQuery({
    queryKey: ['tvShow'],
    queryFn: getTvShow,
    select: (data) => data.results,
  })
