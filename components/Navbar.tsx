"use client";

import { useState, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ThemeContext } from "../app/theme-provider";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, setTheme } = useContext(ThemeContext);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() !== "") {
      router.push(`/search/${encodeURIComponent(searchQuery)}`);
      setSearchQuery(""); // optional: clear input after search
      setOpen(false); // optional: close mobile menu
    }
  };

  return (
    <nav className={`px-2 py-3 border-b border-gray-300 ${theme === "dark" ? "text-gray-50 bg-gray-900 shadow-lg" : "bg-white shadow-md"}`}>
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <div className="flex items-center">
          <Image src="/images.jpeg" alt="Logo" width={50} height={50} priority  className="rounded-full"/>
          <span className="font-bold text-lg ml-2">NiteFlix</span>
        </div>

        <ul className="hidden md:flex space-x-6 items-center">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/movie">Popular</Link></li>
          <li><Link href="/movie/top-rated">Top Rated</Link></li>
          <li><Link href="/movie/upcoming">Upcoming</Link></li>

          <li>
            <form onSubmit={handleSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className={`ml-4 px-2 py-1 rounded-md border-2 focus:outline-none transition-colors ${
                  theme === "dark"
                    ? "bg-gray-700 border-gray-50 text-gray-50 placeholder-gray-300"
                    : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
                }`}
              />
            </form>
          </li>
        </ul>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="px-2 py-1 border rounded-md cursor-pointer"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>

          <button
            className="md:hidden focus:outline-none cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden mt-3 space-y-3">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className={`w-full px-2 py-1 rounded-md border-2 focus:outline-none transition-colors ${
                theme === "dark"
                  ? "bg-gray-700 border-gray-50 text-gray-50 placeholder-gray-300"
                  : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
              }`}
            />
          </form>

          <ul className="space-y-2">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/movie">Popular</Link></li>
            <li><Link href="/movie/top-rated">Top Rated</Link></li>
            <li><Link href="/movie/upcoming">Upcoming</Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
