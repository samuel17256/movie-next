import { useQuery } from "@tanstack/react-query";
import { useGetUpcomingMovieQueryParams,useGetUpcomingMovieResponse } from "@/type/upcoming";
import http from "@/services/http";

const useGetUpcomingMovies=(params?:useGetUpcomingMovieQueryParams)=>{
    return useQuery<useGetUpcomingMovieResponse>({
        queryKey:["upcomingMovies",params],
        queryFn: async()=>{
            const response=await http.httpGetUpcomingMovies();
            return response.data;
        }
    })
}

export default useGetUpcomingMovies