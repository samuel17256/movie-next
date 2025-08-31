const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;

export default Object.freeze({
   popularMovies: `/movie/popular?api_key=${API_KEY}`,
  topRatedMovies: `/movie/top_rated?api_key=${API_KEY}`,
  upcomingMovies: `/movie/upcoming?api_key=${API_KEY}`,
  movieDetails: (id: string | number) => `/movie/${id}?api_key=${API_KEY}`,
});

