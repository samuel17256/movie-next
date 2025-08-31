import { useQuery } from "@tanstack/react-query";
import { useGetPopularMovieQueryParams,useGetPopularMovieResponse } from "@/type/popular";
import http from "@/services/http";

const useGetPopularMovies = (params?: useGetPopularMovieQueryParams) => {
  return useQuery<useGetPopularMovieResponse>({
    queryKey: ["popularMovies", params],
    queryFn: async () => {
      console.log("Fetching popular movies with params:",);
      const response = await http.httpGetPopularMovies();
      console.log("Response:", response.data);
      return response.data;
    },
  });
};

export default useGetPopularMovies;
