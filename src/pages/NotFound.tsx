import { NavLink } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center space-y-6">
        {/* Big 404 */}
        <h1 className="text-7xl md:text-8xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          404
        </h1>

        {/* Message */}
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">Oops! Page not found.</h2>
          <p className="text-gray-600 dark:text-gray-400">
            The page you are looking for doesn’t exist or has been moved.
          </p>
        </div>

        {/* Action */}
        <NavLink
          to="/"
          className="inline-block px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg transition"
        >
          Back to Home
        </NavLink>
      </div>
    </div>
  );
};

export default NotFound;
