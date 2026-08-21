import { PawPrint } from 'lucide-react';
import { Link } from 'react-router';
import { useTranslation } from '../../lib/useTranslation';

export default function Footer() {
  const { t } = useTranslation();
  const f = t.footer;

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 mt-auto transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <PawPrint className="h-6 w-6 text-green-600" />
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Pawsport</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              {f.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{f.shop}</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.dogFood}</Link></li>
              <li><Link to="/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.catFood}</Link></li>
              <li><Link to="/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.treatsToys}</Link></li>
              <li><Link to="/products" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.newArrivals}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{f.yourAccount}</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link to="/dashboard" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.petProfiles}</Link></li>
              <li><Link to="/dashboard" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.orderHistory}</Link></li>
              <li><Link to="/cart" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.shoppingCart}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">{f.support}</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><a href="#" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.faq}</a></li>
              <li><a href="#" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.shippingReturns}</a></li>
              <li><a href="#" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.contactUs}</a></li>
              <li><a href="#" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">{f.privacyPolicy}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {f.copyright}
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-400 dark:text-slate-500">
            <span>{f.serving}</span>
            <span aria-hidden="true">🇨🇦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
