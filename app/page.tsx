"use client";

import { useContext } from "react";
import { ThemeContext } from "../app/theme-provider";

export default function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`flex  flex-col transition-colors ${
        theme === "dark" ? "bg-gray-900 text-gray-50" : "bg-white text-gray-900"
      }`}
    >
      <div className="flex flex-col justify-center items-center text-center min-h-screen mx-auto px-4">
        <h1 className="text-3xl font-bold mt-10 mb-4">Welcome to NiteFlix</h1>
        <p className="text-lg">
          Browse popular, top-rated, and upcoming movies all in one place!
        </p>
      </div>
    </div>
  );
}
