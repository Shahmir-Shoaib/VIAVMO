import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 text-center">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">404</p>
      <h1 className="text-4xl font-black text-slate-900 md:text-6xl">Page not found</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-600">
        The page you were looking for doesn’t exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        Return home
      </Link>
    </div>
  );
}
