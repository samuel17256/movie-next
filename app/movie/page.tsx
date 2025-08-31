"use client";

import Image from "next/image";
import Link from "next/link";
import useGetPopularMovies from "@/hooks/use-getPopularMovies.query";
import { getPosterUrl } from "@/utilis/image";
import { ThemeContext } from "../theme-provider";
import { useContext } from "react";

export default function PopularMovies() {
  const { theme } = useContext(ThemeContext);
  const { data, isLoading, error } = useGetPopularMovies();

  if (isLoading) return <p>Loading movies...</p>;
  if (error) return <p>Error: {(error as Error).message}</p>;

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 ${theme === "dark" ? "bg-gray-900 text-gray-50" : "bg-white text-gray-900"}`}>
      <h1 className="text-2xl font-bold mb-6">Popular Movies</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {data?.results?.map((movie: any) => (
          <Link key={movie.id} href={`/movie/${movie.id}`} className="block">
            <div className="flex flex-col items-center shadow-2xl cursor-pointer py-6">
              <div className="relative w-[360px] h-[500px] rounded-t overflow-hidden">
                <Image
                  src={getPosterUrl(movie.poster_path)}
                  alt={movie.title}
                  fill
                  className="object-cover transition-transform duration-300"
                />
              </div>
              <h3 className="mt-2 text-center text-2xl font-semibold p-2">
                {movie.title}
              </h3>
              <p className="text-center text-sm text-gray-600 line-clamp-3 p-4">
                {movie.overview}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
