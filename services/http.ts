import axios from "axios";
import endpoints from "./enpoints";

const AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

class BaseURL {
async httpGetPopularMovies() {
  try {
    const url = endpoints.popularMovies;
    console.log("Full Request URL:", `${process.env.NEXT_PUBLIC_API_URL}${url}`);
    
    const response = await AxiosInstance.get(url);
    return response;
  } catch (error) {
    console.error("Error fetching popular movies:", error);
    throw error;
  }
}


  async httpGetTopRatedMovies() {
    try {
      const url = endpoints.topRatedMovies;
      console.log("Full Request URL:", `${process.env.NEXT_PUBLIC_API_URL}${url}`);

      const response = await AxiosInstance.get(url);
      return response;
    } catch (error) {
      console.error("Error fetching top rated movies:", error);
      throw error;
    }
  }

  async httpGetUpcomingMovies() {
    try {
      const url = endpoints.upcomingMovies;
      console.log("Full Request URL:", `${process.env.NEXT_PUBLIC_API_URL}${url}`);

      const response = await AxiosInstance.get(url);
      return response;
    } catch (error) {
      console.error("Error fetching upcoming movies:", error);
      throw error;
    }
  }

  async httpGetMovieDetails(id: number) {
  try {
    const url = endpoints.movieDetails(id);
    console.log("Full Request URL:", `${process.env.NEXT_PUBLIC_API_URL}${url}`);
    const response = await AxiosInstance.get(url);
    return response;
  } catch (error) {
    console.error(`Error fetching details for movie ${id}:`, error);
    throw error;
  }
}
}

const http = new BaseURL();
export default http;
