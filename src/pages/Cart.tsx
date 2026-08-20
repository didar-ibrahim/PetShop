import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { getUserPets } from '../lib/api/pets';
import { Pet } from '../types';
import { Trash2, AlertTriangle, ArrowRight, ShieldAlert, CheckCircle2, Minus, Plus } from 'lucide-react';

export default function Cart() {
  const { items, removeItem, updateQuantity, getCartTotal } = useCartStore();
  const { user } = useAuthStore();
  const [pets, setPets] = useState<Pet[]>([]);
  const [isLoadingPets, setIsLoadingPets] = useState(true);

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

  // Safe-Cart Logic: Cross-reference cart items with pet allergies
  const warnings: { petName: string; allergens: string[]; productName: string }[] = [];
  
  if (user && pets.length > 0) {
    items.forEach((item) => {
      const productIngredients = item.product.ingredients || [];
      pets.forEach((pet) => {
        const petAllergies = pet.allergies || [];
        const matches = productIngredients.filter((ing) => petAllergies.includes(ing));
        
        if (matches.length > 0) {
          warnings.push({
            petName: pet.name,
            allergens: matches,
            productName: item.product.name,
          });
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
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-slate-100 mb-6">
          <Trash2 className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link 
          to="/products"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-md font-medium hover:bg-green-700 transition-colors"
        >
          Start Shopping <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          
          {/* Safe-Cart Warnings Section */}
          {user && !isLoadingPets && warnings.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-red-100 rounded-full text-red-600">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-red-900">Safe-Cart Alert</h3>
                  <p className="text-red-700 mt-1 mb-4">We noticed some items in your cart conflict with your pets' profiles.</p>
                  <ul className="space-y-3">
                    {warnings.map((w, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-red-800 bg-red-100/50 p-3 rounded-md">
                        <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                        <span>
                          <strong>{w.productName}</strong> contains <span className="font-bold underline">{w.allergens.join(', ')}</span>. 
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
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-800 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-green-600" />
              <p className="text-sm font-medium">Safe-Cart verified. All items match your pets' dietary profiles!</p>
            </div>
          )}

          {/* Cart Items */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <ul className="divide-y divide-slate-200">
              {items.map((item) => (
                <li key={item.product.id} className="p-6 flex flex-col sm:flex-row gap-6">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-24 h-24 object-cover rounded-md bg-slate-100"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{item.product.name}</h4>
                        <p className="text-sm text-slate-500 mt-1">{item.product.category}</p>
                      </div>
                      <p className="text-lg font-bold text-slate-900">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-slate-300 rounded-md">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-2 hover:bg-slate-50 text-slate-600 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-4 font-medium text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-2 hover:bg-slate-50 text-slate-600 transition-colors"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-1 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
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
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 sticky top-24">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h3>
            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-medium">{formatPrice(getCartTotal())}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-slate-900 font-medium">Calculated at checkout</span>
              </div>
              <div className="flex justify-between">
                <span>Taxes</span>
                <span className="text-slate-900 font-medium">Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Total (CAD)</span>
                <span className="text-2xl font-bold text-green-700">{formatPrice(getCartTotal())}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className={`w-full mt-8 bg-green-600 text-white px-4 py-3 rounded-lg font-bold hover:bg-green-700 transition-colors focus:ring-4 focus:ring-green-200 shadow-sm flex justify-center items-center gap-2 ${warnings.length > 0 ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
            >
              Proceed to Checkout
            </Link>
            
            {warnings.length > 0 && (
              <p className="mt-3 text-xs text-red-600 font-medium text-center">
                Please resolve Safe-Cart alerts before checking out.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
