import React from 'react'
import PropTypes from 'prop-types'
import MovieCard from '@/components/MovieCard';
import { fetchWithRetry } from '@/lib/fetchWithRetry';

const fetchPopularMoviesList = async () => {
    const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';
    const options = {
      method: 'GET',
      headers: { accept: 'application/json', Authorization: `Bearer ${process.env.ACCESS_TOKEN}` }
    };
    const res = await fetchWithRetry(url, options);
    const data = await res.json();
    return data;
}

const Home = async (props) => {
  const data = await fetchPopularMoviesList();

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 sm:grid-cols-3">
      {data.results.map((movie) => (
        <MovieCard
          posterPath={movie.poster_path}
          title={movie.original_title}
          description={movie.overview}
          id={movie.id}
          key={movie.id}
        />
      ))}
    </div>
  )
}

export default Home