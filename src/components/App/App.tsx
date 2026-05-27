import { useEffect, useState } from 'react'
import SearchBar from '../SearchBar/SearchBar'
import type { Movie } from '../../types/movie'
import MovieGrid from '../MovieGrid/MovieGrid'
import { fetchMovies } from '../../services/movieService'
import Loader from '../Loader/Loader'
import toast, { Toaster } from 'react-hot-toast'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'

export default function App() {
  const notify = () => toast('No movies found for your request.')
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isError, setIsError] = useState(false)

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie)
  }

  const handleCatch = (text: string) => {
    setQuery(text)
  }

  useEffect(() => {
    const getMovies = async () => {
      try {
        setIsError(false)
        setIsLoading(true)
        setMovies([])

        const data = await fetchMovies(query)

        setMovies(data)
        if (data.length === 0 && query.trim()) {
          notify()
        }
      } catch (error) {
        setIsError(true)
        console.error(error)
      } finally {
        setIsLoading(false)
      }
    }

    getMovies()
  }, [query])
  return (
    <div>
      <SearchBar onSubmit={handleCatch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {!isLoading && !isError && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleSelectMovie} />
      )}
      <Toaster position="top-center" />
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  )
}
