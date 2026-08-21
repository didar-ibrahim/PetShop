import { Link } from 'react-router';
import { Home } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function NotFound() {
  const { t } = useTranslation();
  const n = t.notFound;

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-9xl font-extrabold text-slate-100 dark:text-slate-800">404</h1>
      <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 tracking-tight">{n.title}</h2>
      <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto mb-8">
        {n.subtitle}
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 rounded-md font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors"
      >
        <Home className="h-4 w-4" />
        {n.goHome}
      </Link>
    </div>
  );
}
