import axios from 'axios'
import type { Movie } from '../types/movie'

interface TMDBResponse {
  results: Movie[]
  total_pages: number
}
export const fetchMovies = async (
  query: string,
  page: number
): Promise<TMDBResponse> => {
  const url = query
    ? 'https://api.themoviedb.org/3/search/movie'
    : 'https://api.themoviedb.org/3/movie/popular'

  const response = await axios.get<TMDBResponse>(url, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
    params: { query: query || undefined, page: page },
  })

  return response.data
}
