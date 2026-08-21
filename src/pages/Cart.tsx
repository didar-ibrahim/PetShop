import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { getUserPets } from '../lib/api/pets';
import { Pet } from '../types';
import { Trash2, AlertTriangle, ArrowRight, ShieldAlert, CheckCircle2, Minus, Plus } from 'lucide-react';
import { useTranslation } from '../lib/useTranslation';

export default function Cart() {
  const { items, removeItem, updateQuantity, getCartTotal } = useCartStore();
  const { user } = useAuthStore();
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoadingPets, setIsLoadingPets] = useState(true);
  const { t } = useTranslation();
  const c = t.cart;

  useEffect(() => {
    if (user) {
      getUserPets(user.uid)
        .then(setPets)
        .catch(console.error)
        .finally(() => setIsLoadingPets(false));
    } else {
      setIsLoadingPets(false);
    }
  }, [user]);

  // Safe-Cart Logic
  const warnings: { petName: string; allergens: string[]; productName: string }[] = [];

  if (user && pets.length > 0) {
    items.forEach((item) => {
      const productIngredients = item.product.ingredients || [];
      pets.forEach((pet) => {
        const petAllergies = pet.allergies || [];
        const matches = productIngredients.filter((ing) => petAllergies.includes(ing));
        if (matches.length > 0) {
          warnings.push({ petName: pet.name, allergens: matches, productName: item.product.name });
        }
      });
    });
  }

  const formatPrice = (cents: number) => {
    return new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(cents / 100);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-24 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 mb-6">
          <Trash2 className="h-10 w-10 text-slate-400 dark:text-slate-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{c.empty}</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-8">{c.emptyDesc}</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition-colors"
        >
          {c.startShopping} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">{c.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">

          {/* Safe-Cart Warnings */}
          {user && !isLoadingPets && warnings.length > 0 && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-full text-red-600 dark:text-red-400">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-900 dark:text-red-300">{c.safeCartAlert}</h3>
                  <p className="text-red-700 dark:text-red-400 mt-1 mb-4">{c.safeCartDesc}</p>
                  <ul className="space-y-3">
                    {warnings.map((w, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-red-800 dark:text-red-300 bg-red-100/50 dark:bg-red-900/30 p-3 rounded-md">
                        <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                        <span>
                          <strong>{w.productName}</strong> contains <span className="font-bold underline">{w.allergens.join(', ')}</span>.{' '}
                          This conflicts with <strong>{w.petName}'s</strong> recorded allergies.
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {user && !isLoadingPets && warnings.length === 0 && pets.length > 0 && (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-center gap-3 text-green-800 dark:text-green-300 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <p className="text-sm font-medium">{c.safeCartOk}</p>
            </div>
          )}

          {/* Cart Items */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm overflow-hidden">
            <ul className="divide-y divide-slate-200 dark:divide-slate-700">
              {items.map((item) => (
                <li key={item.product.id} className="p-6 flex flex-col sm:flex-row gap-6">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-md bg-slate-100 dark:bg-slate-700"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white">{item.product.name}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{item.product.category}</p>
                      </div>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-slate-300 dark:border-slate-600 rounded-md">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-4 font-medium text-slate-900 dark:text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                        {c.remove}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-4">
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-6 sticky top-24">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{c.orderSummary}</h3>
            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex justify-between">
                <span>{c.subtotal}</span>
                <span className="text-slate-900 dark:text-white font-medium">{formatPrice(getCartTotal())}</span>
              </div>
              <div className="flex justify-between">
                <span>{c.shipping}</span>
                <span className="text-slate-900 dark:text-white font-medium">{c.calcAtCheckout}</span>
              </div>
              <div className="flex justify-between">
                <span>{c.taxes}</span>
                <span className="text-slate-900 dark:text-white font-medium">{c.calcAtCheckout}</span>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-600 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900 dark:text-white">{c.total}</span>
                <span className="text-2xl font-bold text-green-700 dark:text-green-400">{formatPrice(getCartTotal())}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className={`w-full mt-8 bg-green-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors focus:ring-4 focus:ring-green-200 shadow-sm flex justify-center items-center gap-2 ${warnings.length > 0 ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
            >
              {c.checkout}
            </Link>
            {warnings.length > 0 && (
              <p className="mt-3 text-xs text-red-600 dark:text-red-400 font-medium text-center">
                {c.resolveAlerts}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
