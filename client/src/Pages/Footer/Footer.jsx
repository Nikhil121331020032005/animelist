import React from "react";
import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center md:justify-between px-4 gap-4">
        {/* Left or Logo Section */}
        <div className="text-center md:text-left">
          <h2 className="font-bold text-lg">Anime Manager</h2>
          <p className="text-sm text-gray-400">Manage your anime watchlist easily</p>
        </div>

        {/* Links Section */}
        <div className="flex gap-6 justify-center">
          <NavLink
            to="/about"
            className="hover:text-orange-400 transition-colors"
          >
            About Us
          </NavLink>
          <a
            href="https://github.com/Nikhil121331020032005?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-400 transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Optional Right Section (for future social icons or copyright) */}
        <div className="text-center md:text-right text-gray-400 text-sm">
          © {new Date().getFullYear()} Anime Manager
        </div>
      </div>
    </footer>
  );
}


