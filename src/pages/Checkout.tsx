import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { Province } from '../types';
import { CANADIAN_TAX_RATES, calculateTaxes, formatPrice, calculateShipping } from '../lib/utils/tax';
import { createOrder } from '../lib/api/orders';
import { Loader2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';

const addressSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  street: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  province: z.enum(Object.keys(CANADIAN_TAX_RATES) as [Province, ...Province[]], { 
    required_error: 'Please select a province' 
  }),
  postalCode: z.string().regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, 'Invalid Canadian postal code'),
});

type AddressFormData = z.infer<typeof addressSchema>;

export default function Checkout() {
  const { items, getCartTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, formState: { errors } } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      province: 'ON',
    }
  });

  const selectedProvince = watch('province');
  const subtotal = getCartTotal();
  
  // Calculate dynamic totals
  const shipping = calculateShipping(subtotal);
  const tax = selectedProvince ? calculateTaxes(subtotal + shipping, selectedProvince as Province) : 0;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    if (items.length === 0 && !isSubmitting) {
      navigate('/cart');
    }
    if (!user) {
      navigate('/login?redirect=checkout');
    }
  }, [items.length, user, navigate, isSubmitting]);

  const onSubmit = async (data: AddressFormData) => {
    if (!user) return;
    setIsSubmitting(true);
    setError('');

    try {
      // Create the order in Firestore
      const order = await createOrder({
        userId: user.uid,
        items: items,
        shippingAddress: data,
        status: 'PAID', // Simulating successful payment for MVP
        subtotal,
        shippingCost: shipping,
        taxAmount: tax,
        total,
      });

      // Clear cart
      clearCart();

      // Navigate to success page
      navigate(`/order-success/${order.id}`);
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError('An error occurred while processing your order. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (!user || items.length === 0) return null;

  return (
    <div className="max-w-6xl mx-auto py-8">
      <Link to="/cart" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back to Cart
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-8">Checkout</h1>

          {error && (
            <div className="mb-8 p-4 rounded-md bg-red-50 text-red-700 text-sm font-medium">
              {error}
            </div>
          )}

          <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-6">Shipping Information</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                  <input
                    {...register('firstName')}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                  <input
                    {...register('lastName')}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  />
                  {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Street Address</label>
                  <input
                    {...register('street')}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  />
                  {errors.street && <p className="mt-1 text-sm text-red-600">{errors.street.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                  <input
                    {...register('city')}
                    className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm"
                  />
                  {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Province</label>
                    <select
                      {...register('province')}
                      className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm bg-white"
                    >
                      {Object.keys(CANADIAN_TAX_RATES).map(prov => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                    {errors.province && <p className="mt-1 text-sm text-red-600">{errors.province.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Postal Code</label>
                    <input
                      {...register('postalCode')}
                      placeholder="A1A 1A1"
                      className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm uppercase"
                    />
                    {errors.postalCode && <p className="mt-1 text-sm text-red-600">{errors.postalCode.message}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Payment</h2>
              <p className="text-slate-500 text-sm mb-6">For this MVP, no real credit card is required. Clicking "Place Order" will simulate a successful Stripe transaction.</p>
              
              <div className="bg-slate-50 p-4 rounded-md border border-slate-200 flex items-center justify-center text-slate-400 gap-2">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <span className="text-sm font-medium text-slate-600">Simulated Secure Payment</span>
              </div>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 sticky top-24">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Order Summary</h3>
            
            <ul className="divide-y divide-slate-200 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {items.map((item) => (
                <li key={item.product.id} className="py-4 flex gap-4">
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 object-cover rounded-md bg-white border border-slate-200" />
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-sm font-bold text-slate-900 line-clamp-1">{item.product.name}</h4>
                    <div className="flex justify-between items-center mt-1 text-sm">
                      <span className="text-slate-500">Qty: {item.quantity}</span>
                      <span className="font-bold text-slate-900">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 text-sm text-slate-600 border-t border-slate-200 pt-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-900 font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping {shipping === 0 && <span className="text-green-600 font-bold ml-1">(Free!)</span>}</span>
                <span className="text-slate-900 font-medium">{formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax ({selectedProvince})</span>
                <span className="text-slate-900 font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900">Total (CAD)</span>
                <span className="text-2xl font-bold text-green-700">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="w-full mt-8 bg-green-600 text-white px-4 py-4 rounded-lg font-bold hover:bg-green-700 transition-colors focus:ring-4 focus:ring-green-200 shadow-sm flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</>
              ) : (
                'Place Order'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
