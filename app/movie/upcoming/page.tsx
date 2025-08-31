"use client";

import useGetUpcomingMovies from "@/hooks/use-getUpcoming.query";
import Image from "next/image";
import { getPosterUrl } from "@/utilis/image";
import { ThemeContext } from "@/app/theme-provider";
import { useContext } from "react";

const UpcomingMoviesPage = () => {
    const { theme } = useContext(ThemeContext);
  const { data, isLoading, isError } = useGetUpcomingMovies();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (isError) return <p className="text-center mt-10 text-red-500">Error fetching upcoming movies</p>;

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${theme === "dark" ? "bg-gray-900 text-gray-50" : "bg-white text-gray-900"}`}>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Upcoming Movies</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {data?.results.map((movie) => (
          <li key={movie.id} className="flex flex-col items-center shadow-2xl rounded-lg p-4">
            <div className="relative w-[350px] h-[470px]">
              <Image
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                fill
                className="object-cover rounded-md"
              />
            </div>
            <h3 className="mt-4 text-center text-lg font-semibold text-gray-900">{movie.title}</h3>
            <p className="text-gray-600">{movie.release_date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UpcomingMoviesPage;
