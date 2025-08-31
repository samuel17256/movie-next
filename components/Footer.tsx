"use client";

import React from "react";
import Link from "next/link";
import { FaTwitter, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";``

const Footer = () => {
  return (
    <footer className="mt-16 border-gray-200">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-semibold">NiteFlix</h3>
            <p className="mt-2 text-sm text-gray-600">
              Discover and track your favorite movies. Trailers, ratings, and watchlists—made simple.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li><Link href="/movie" className="hover:underline">Popular</Link></li>
              <li><Link href="/movie/top-rated" className="hover:underline">Top Rated</Link></li>
              <li><Link href="/movie/upcoming" className="hover:underline">Upcoming</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">Resources</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              <li><Link href="/privacy" className="hover:underline">Privacy</Link></li>
              <li><Link href="/terms" className="hover:underline">Terms</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide">Follow</h4>
            <div className="mt-3 flex items-center gap-4 text-xl">
              <a href="#" aria-label="Twitter" className="hover:opacity-75"><FaTwitter /></a>
              <a href="#" aria-label="GitHub" className="hover:opacity-75"><FaGithub /></a>
              <a href="#" aria-label="Instagram" className="hover:opacity-75"><FaInstagram /></a>
              <a href="#" aria-label="YouTube" className="hover:opacity-75"><FaYoutube /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} NiteFlix. All rights reserved.</p>
          <p className="text-xs">
            Built with <span className="font-medium">Next.js</span> &amp; <span className="font-medium">Tailwind CSS</span>.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
