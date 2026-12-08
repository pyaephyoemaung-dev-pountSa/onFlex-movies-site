import axios from 'axios'

const baseURL = import.meta.env.VITE_BASE_URL
const apiToken = import.meta.env.VITE_API_TOKEN

export const imageURL = import.meta.env.VITE_TMDB_IMAGE_URL

const api = axios.create({
  baseURL,
  headers: {
    Authorization: `Bearer ${apiToken}`,
  },
})

export default api
