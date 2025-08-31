export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  runtime: number;
  budget: number;
  revenue: number;
  imdb_id: string;
  vote_average: number;
}

export type MovieDetailsResponse = MovieDetails;
