import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const HomePageLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-black">
      <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="w-full h-16 md:h-20 px-10 md:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo + Brand Name */}
          <NavLink to="/" className="flex items-center gap-2 md:gap-3 group">
            {/* Light mode logo */}
            <img
              src="/assets/hero.png"
              alt="SKApp Logo"
              className="h-10 w-10 md:h-20 md:w-20 object-contain transition-transform group-hover:scale-110 dark:hidden"
              loading="eager"
            />
            {/* Dark mode logo */}
            <img
              src="/assets/hero.png"
              alt="SKApp Logo"
              className="h-10 w-10 md:h-16 md:w-16 rounded-xl object-contain transition-transform group-hover:scale-110 hidden dark:block"
              loading="eager"
            />
          </NavLink>
          <nav className="flex items-center gap-4 md:gap-6 text-sm md:text-base">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                  isActive
                    ? 'font-semibold text-indigo-600 dark:text-indigo-400'
                    : ''
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                  isActive
                    ? 'font-semibold text-indigo-600 dark:text-indigo-400'
                    : ''
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors ${
                  isActive
                    ? 'font-semibold text-indigo-600 dark:text-indigo-400'
                    : ''
                }`
              }
            >
              Contact
            </NavLink>
            <NavLink
              to="/signin"
              className="px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/signup"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-md hover:shadow-lg"
            >
              Sign Up
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main Content - Full Width with Padding */}
      <main className="w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <Outlet />
      </main>
    </div>
  );
};

export default HomePageLayout;
