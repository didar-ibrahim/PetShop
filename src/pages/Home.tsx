import { Link } from 'react-router';
import { ShieldCheck, HeartPulse, Truck, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 rounded-3xl text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=2069"
            alt="Happy dogs running"
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 px-6 py-24 sm:py-32 lg:px-16 flex flex-col items-center text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-300 text-sm font-medium mb-6 border border-green-500/30 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Now serving all Canadian provinces
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1]">
            Shop smarter for your <span className="text-green-400">best friend.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed">
            Create a Pawsport profile to unlock intelligent allergy warnings, personalized food recommendations, and a shopping experience built entirely around your pet's health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/products" 
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-slate-900 px-8 py-3.5 rounded-lg font-bold hover:bg-green-400 transition-colors focus:ring-4 focus:ring-green-500/30"
            >
              Shop the Catalog <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              to="/login" 
              className="inline-flex items-center justify-center bg-white/10 text-white border border-white/20 px-8 py-3.5 rounded-lg font-bold hover:bg-white/20 transition-colors backdrop-blur-sm"
            >
              Create Free Pawsport
            </Link>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Why choose Pawsport?</h2>
          <p className="text-slate-600 mt-4 text-lg">We combine premium products with intelligent software to keep your pets safe and healthy.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="mx-auto w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <ShieldCheck className="h-7 w-7 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Safe-Cart Technology</h3>
            <p className="text-slate-600 leading-relaxed">
              Our intelligent cart automatically cross-references product ingredients against your pet's recorded allergies, warning you before you checkout.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="mx-auto w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
              <HeartPulse className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Personalized Profiles</h3>
            <p className="text-slate-600 leading-relaxed">
              Store your pet's weight, age, activity level, and dietary needs in one secure place to receive tailored product recommendations.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow text-center">
            <div className="mx-auto w-14 h-14 bg-amber-100 rounded-full flex items-center justify-center mb-6">
              <Truck className="h-7 w-7 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Canadian Logistics</h3>
            <p className="text-slate-600 leading-relaxed">
              Prices in CAD, accurate provincial taxes at checkout, and flat-rate shipping coast-to-coast. Free shipping on orders over $100.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
