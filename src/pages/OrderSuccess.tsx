import { useParams, Link } from 'react-router';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function OrderSuccess() {
  const { orderId } = useParams();
  const { t } = useTranslation();
  const o = t.orderSuccess;

  return (
    <div className="max-w-2xl mx-auto py-24 text-center px-4">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-100 dark:bg-green-900/30 mb-8">
        <CheckCircle className="h-12 w-12 text-green-600 dark:text-green-400" />
      </div>

      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
        {o.title}
      </h1>

      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
        {o.subtitle}
      </p>

      <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mb-10 max-w-md mx-auto">
        <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 mb-2">
          <Package className="h-5 w-5" />
          <span className="font-medium uppercase tracking-wider text-sm">{o.orderId}</span>
        </div>
        <p className="text-xl font-mono font-bold text-slate-900 dark:text-white">{orderId}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to="/products"
          className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-md font-medium hover:bg-green-700 transition-colors"
        >
          {o.continueShopping}
        </Link>
        <Link
          to="/dashboard"
          className="w-full sm:w-auto bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 px-8 py-3 rounded-md font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
        >
          {o.viewDashboard} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
