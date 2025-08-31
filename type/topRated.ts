export interface UseGetTopRatedMovieQueryParams {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
}

export interface UseGetTopRatedMovieResponse {
  results: UseGetTopRatedMovieQueryParams[];
}
