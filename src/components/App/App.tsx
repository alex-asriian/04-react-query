import { useEffect, useState } from 'react'
import SearchBar from '../SearchBar/SearchBar'
import type { Movie } from '../../types/movie'
import MovieGrid from '../MovieGrid/MovieGrid'
import { fetchMovies } from '../../services/movieService'
import Loader from '../Loader/Loader'
import toast, { Toaster } from 'react-hot-toast'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
import { useQuery } from '@tanstack/react-query'
import Pagination from '../Pagination/Pagination'

export default function App() {
  const notify = () => toast('No movies found for your request.')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie)
  }

  const handleCatch = (text: string) => {
    setQuery(text)
    setPage(1)
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: query.trim() !== '',
  })

  const movies = data?.results || []
  const totalPages = data?.total_pages || 0

  useEffect(() => {
    if (data && data.results.length === 0) {
      notify()
    }
  }, [data])
  // useEffect(() => {
  //   const getMovies = async () => {
  //     try {
  //       setIsError(false)
  //       setIsLoading(true)
  //       setMovies([])

  //       const data = await fetchMovies(query)

  //       setMovies(data)
  //       if (data.length === 0 && query.trim()) {
  //         notify()
  //       }
  //     } catch (error) {
  //       setIsError(true)
  //       console.error(error)
  //     } finally {
  //       setIsLoading(false)
  //     }
  //   }

  //   getMovies()
  // }, [query])
  return (
    <div>
      <SearchBar onSubmit={handleCatch} />
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {!isLoading && !isError && movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleSelectMovie} />
      )}
      {totalPages > 1 && !isLoading && (
        <Pagination
          totalPages={totalPages}
          currentPage={page}
          onPageChange={setPage}
        />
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
