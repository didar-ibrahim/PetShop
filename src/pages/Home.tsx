import { Link } from 'react-router';
import { ShieldCheck, HeartPulse, Truck, ArrowRight } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function Home() {
  const { t } = useTranslation();
  const h = t.home;

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 dark:bg-none dark:bg-slate-900 rounded-3xl text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=2069"
            alt="Happy dogs running"
            className="w-full h-full object-cover opacity-20 dark:opacity-40 mix-blend-overlay"
          />
          {/* Light mode: subtle vignette from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-transparent to-transparent dark:from-slate-900/60 dark:via-transparent dark:to-slate-900/30" />
        </div>
        <div className="relative z-10 px-6 py-24 sm:py-32 lg:px-16 flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm font-medium mb-6 border border-green-500/30 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            {h.badge}
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            {h.hero} <span className="text-green-400">{h.heroBold}</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
            {h.heroDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-slate-900 px-8 py-3.5 rounded-lg font-bold hover:bg-green-400 transition-colors focus:ring-4 focus:ring-green-500/30"
            >
              {h.shopBtn} <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center justify-center bg-white/10 text-white border border-white/20 px-8 py-3.5 rounded-lg font-bold hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              {h.createBtn}
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">{h.whyTitle}</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-4 text-lg">{h.whyDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group bg-white dark:bg-slate-800/60 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-slate-900/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mx-auto w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck className="h-7 w-7 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{h.feature1Title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {h.feature1Desc}
            </p>
          </div>

          <div className="group bg-white dark:bg-slate-800/60 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-slate-900/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mx-auto w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <HeartPulse className="h-7 w-7 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{h.feature2Title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {h.feature2Desc}
            </p>
          </div>

          <div className="group bg-white dark:bg-slate-800/60 rounded-2xl p-8 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg dark:hover:shadow-slate-900/40 transition-all duration-300 text-center hover:-translate-y-1">
            <div className="mx-auto w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Truck className="h-7 w-7 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{h.feature3Title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {h.feature3Desc}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
