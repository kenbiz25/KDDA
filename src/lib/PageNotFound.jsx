import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#f0f7fb]">
      <div className="max-w-md w-full text-center space-y-6">
        <div>
          <h1 className="text-7xl font-bold text-[#2596be]/30">404</h1>
          <div className="h-0.5 w-16 bg-[#2596be]/20 mx-auto mt-2" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-[#1a4e72]">Page Not Found</h2>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">
            The page you are looking for could not be found.
          </p>
        </div>
        <Link
          to="/Home"
          className="inline-flex items-center gap-2 bg-[#2596be] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#1a7a9e] transition-colors"
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
