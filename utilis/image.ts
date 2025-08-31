export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const getPosterUrl = (path?: string, size: string = "w500") =>
  path ? `${IMAGE_BASE_URL}/${size}${path}` : "/fallback-poster.jpg";
