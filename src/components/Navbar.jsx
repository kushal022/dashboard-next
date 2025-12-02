"use client";

import { Bell, Search, Sun, Moon, Menu, SquareChevronLeft, SquareChevronRight } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar({open, onMenuClick}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="w-full sticky top-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-300 dark:border-gray-800 flex items-center justify-between px-6 transition shadow-md z-10">
        <div>
            <button
        className=" p-2 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        onClick={onMenuClick}
      >
        {open ? <SquareChevronLeft className="w-6, h-6"/>: <SquareChevronRight className="w-6, h-6"/>}
      </button>
        </div>
      {/* Search */}
      <div className="flex items-center bg-gray-200 dark:bg-gray-800 px-3 py-2 rounded-xl w-72 gap-3 transition">
        <Search size={18} className="text-gray-600 dark:text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none text-gray-700 dark:text-gray-300 w-full text-sm"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-6">

        {/* Theme Toggle Button */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800 transition"
        >
          {theme === "dark" ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} className="text-gray-700" />
          )}
        </button>

        <Bell size={20} className="text-gray-600 dark:text-gray-300 cursor-pointer" />

        <div className="h-9 w-9 rounded-full bg-blue-500 flex items-center justify-center text-sm font-semibold">
          K
        </div>
      </div>
    </div>
  );
}
