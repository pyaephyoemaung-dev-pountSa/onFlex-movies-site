
import { useQuery } from "@tanstack/react-query"
import api from "../api"

const getFeaturedTvShow = async () => {
  const response = await api.get('https://api.themoviedb.org/3/tv/popular')
  return response.data
}
export const useFeaturedTvShowQuery = () => useQuery({
  queryKey: ['featuredTvShow'],
  queryFn: getFeaturedTvShow,
  select: (data) => data.results,
})