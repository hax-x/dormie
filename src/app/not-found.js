import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#fdf9e4] flex flex-col justify-center items-center p-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#65702f] mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">The page you're looking for doesn't exist.</p>
        <Link 
          href="/"
          className="inline-block px-6 py-3 bg-[#65702f] text-white rounded-lg hover:bg-[#4a5222] transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
