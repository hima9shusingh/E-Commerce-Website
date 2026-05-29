import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500 opacity-20 mb-4">
        404
      </h1>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Page not found</h2>
      <p className="text-gray-500 max-w-md mx-auto mb-8 text-lg">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center px-8 py-4 bg-brand-600 text-white rounded-full font-bold text-lg hover:bg-brand-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
      >
        <Home size={20} className="mr-2" /> Go Home
      </Link>
    </div>
  );
};

export default NotFound;
