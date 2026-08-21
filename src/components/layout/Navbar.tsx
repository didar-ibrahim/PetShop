import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';
import { useAuthStore } from '../../store/useAuthStore';
import { useCartStore } from '../../store/useCartStore';
import { useThemeStore } from '../../store/useThemeStore';
import { useLanguageStore } from '../../store/useLanguageStore';
import { useTranslation } from '../../lib/useTranslation';
import { auth } from '../../lib/firebase';
import { LogOut, User, PawPrint, ShoppingCart, ShieldCheck, Sun, Moon, Globe, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { user, role } = useAuthStore();
  const cartItemsCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );
  const { theme, toggleTheme } = useThemeStore();
  const { language, setLanguage } = useLanguageStore();
  const { t } = useTranslation();
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const handleLogout = () => {
    auth.signOut();
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 transition-colors duration-300">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link to="/" className="flex items-center space-x-2 group">
          <PawPrint className="h-6 w-6 text-green-600 group-hover:scale-110 transition-transform duration-200" />
          <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Pawsport</span>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-2 sm:space-x-4">
          <Link
            to="/products"
            className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition-colors"
          >
            {t.nav.shop}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative text-slate-700 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition-colors flex items-center p-1">
            <ShoppingCart className="h-5 w-5" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white shadow-sm ring-2 ring-white dark:ring-slate-900">
                {cartItemsCount}
              </span>
            )}
          </Link>

          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700"
              title="Language / Langue"
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline uppercase font-bold">{language}</span>
              <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
                <button
                  onClick={() => { setLanguage('en'); setLangOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${language === 'en' ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                >
                  <span className="text-base">🇨🇦</span> English
                </button>
                <button
                  onClick={() => { setLanguage('fr'); setLangOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${language === 'fr' ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
                >
                  <span className="text-base">🇫🇷</span> Français
                </button>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 border border-slate-200 dark:border-slate-700"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-yellow-400" />
            )}
          </button>

          {user ? (
            <>
              {role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors flex items-center gap-1 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md"
                >
                  <ShieldCheck className="h-4 w-4" /> {t.nav.admin}
                </Link>
              )}

              <Link
                to="/dashboard"
                className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-green-600 dark:hover:text-green-400 transition-colors hidden sm:block"
              >
                {t.nav.myPets}
              </Link>

              <div className="flex items-center gap-2 border-l pl-3 ml-1 border-slate-200 dark:border-slate-700">
                <Link
                  to="/dashboard"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <User className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 transition-colors"
                  title={t.nav.signOut}
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="border-l pl-3 ml-1 border-slate-200 dark:border-slate-700">
              <Link
                to="/login"
                className="text-sm font-medium bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors shadow-sm"
              >
                {t.nav.signIn}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
