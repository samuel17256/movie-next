"use client";

import useGetTopRatedMovies from "@/hooks/use-getTopRated.query";
import Image from "next/image";
import { getPosterUrl } from "@/utilis/image";
import { ThemeContext } from "@/app/theme-provider";
import { useContext } from "react";

export default function TopRatedPage() {
    const { theme } = useContext(ThemeContext);
  const { data, isLoading, error } = useGetTopRatedMovies();

  if (isLoading) return <p className="text-center mt-10">Loading...</p>;
  if (error)
    return (
      <p className="text-center mt-10 text-red-500">
        Error: {(error as Error).message}
      </p>
    );

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${theme === "dark" ? "bg-gray-900 text-gray-50" : "bg-white text-gray-900"}`}>
      <h1 className="text-3xl font-bold mb-8 text-gray-900">
        Top Rated Movies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {data?.results.map((movie) => (
          <div
            key={movie.id}
            className="flex flex-col items-center shadow-2xl cursor-pointer py-4 rounded-lg"
          >
            <div className="relative w-[355px] h-[500px] rounded-t overflow-hidden">
              <Image
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                fill
                className="object-cover top-0"
              />
            </div>
            <h3 className="mt-4 text-center text-xl font-semibold p-2 text-gray-900">
              {movie.title}
            </h3>
            <p className="text-center text-sm text-gray-600 line-clamp-3 p-4">
              {movie.overview}
            </p>
            {movie.vote_average && (
              <span className="mt-2 text-sm text-gray-700">
                ⭐ {movie.vote_average}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
