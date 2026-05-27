import axios from 'axios'
import type { Movie } from '../types/movie'

interface TMDBResponse {
  results: Movie[]
}
export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const url = query
    ? 'https://api.themoviedb.org/3/search/movie'
    : 'https://api.themoviedb.org/3/movie/popular'

  const response = await axios.get<TMDBResponse>(url, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
    params: query ? { query } : {},
  })

  return response.data.results
}
