export  interface useGetPopularMovieQueryParams {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
}

export interface useGetPopularMovieResponse {
  results: useGetPopularMovieQueryParams[];
}