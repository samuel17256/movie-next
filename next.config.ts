import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    turbopack: {
    root: (__dirname),
  },
  images: {
  domains: ["image.tmdb.org"],
},
};

export default nextConfig;
