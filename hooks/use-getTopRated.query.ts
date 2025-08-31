import { useQuery } from "@tanstack/react-query";
import { UseGetTopRatedMovieQueryParams, UseGetTopRatedMovieResponse } from "@/type/topRated";
import http from "@/services/http";

const useGetTopRatedMovies = (params?: UseGetTopRatedMovieQueryParams) => {
  return useQuery<UseGetTopRatedMovieResponse>({
    queryKey: ["topRatedMovies", params],
    queryFn: async () => {
    //   console.log("Fetching top rated movies with params:", params);
      const response = await http.httpGetTopRatedMovies();
    //   console.log("Response:", response.data);
      return response.data;
    },
  });
};

export default useGetTopRatedMovies;
