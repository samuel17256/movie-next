import Image from "next/image";
import http from "@/services/http";
import { getPosterUrl } from "@/utilis/image";
import type { MovieDetails } from "@/type/popularId";

interface MovieDetailsPageProps {
  params?: { id: string };
}

export default async function MovieDetailsPage({
  params,
}: MovieDetailsPageProps) {
  const { id } = params || {};
  let movie: MovieDetails | null = null;

  try {
    const response = await http.httpGetMovieDetails(Number(id));
    movie = response.data as MovieDetails;
  } catch (error) {
    console.error(`Failed to fetch movie details for ID ${id}`, error);
  }

  if (!movie) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-xl font-bold text-red-500">
          Movie details not found
        </h1>
        <p className="text-gray-600">
          This movie might have been removed or is unavailable.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="relative w-[400px] h-[550px]">
          <Image
            src={getPosterUrl(movie.poster_path) || "/fallback-poster.jpg"}
            alt={movie.title}
            fill
            className="object-cover rounded-lg shadow-md"
          />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-700 mb-4">{movie.overview}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <p>
              <span className="font-semibold text-gray-900">Release Date:</span>{" "}
              {movie.release_date}
            </p>
            <p>
              <span className="font-semibold text-gray-900">Rating:</span>{" "}
              {movie.vote_average}
            </p>
            <p>
              <span className="font-semibold text-gray-900">Runtime:</span>{" "}
              {movie.runtime} minutes
            </p>
            <p>
              <span className="font-semibold text-gray-900">Budget:</span>{" "}
              {movie.budget > 0 ? `$${movie.budget.toLocaleString()}` : "N/A"}
            </p>
            <p>
              <span className="font-semibold text-gray-900">Revenue:</span>{" "}
              {movie.revenue > 0 ? `$${movie.revenue.toLocaleString()}` : "N/A"}
            </p>
            <p>
              <span className="font-semibold text-gray-900">IMDb:</span>{" "}
              {movie.imdb_id ? (
                <a
                  href={`https://www.imdb.com/title/${movie.imdb_id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View on IMDb
                </a>
              ) : (
                "N/A"
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
