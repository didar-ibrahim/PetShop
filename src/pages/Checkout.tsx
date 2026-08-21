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
import { useTranslation } from '../lib/useTranslation';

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
  const { t } = useTranslation();
  const c = t.checkout;

  const { register, handleSubmit, watch, formState: { errors } } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: { province: 'ON' }
  });

  const selectedProvince = watch('province');
  const subtotal = getCartTotal();
  const shipping = calculateShipping(subtotal);
  const tax = selectedProvince ? calculateTaxes(subtotal + shipping, selectedProvince as Province) : 0;
  const total = subtotal + shipping + tax;

  useEffect(() => {
    if (items.length === 0 && !isSubmitting) navigate('/cart');
    if (!user) navigate('/login?redirect=checkout');
  }, [items.length, user, navigate, isSubmitting]);

  const onSubmit = async (data: AddressFormData) => {
    if (!user) return;
    setIsSubmitting(true);
    setError('');
    try {
      const order = await createOrder({
        userId: user.uid,
        items,
        shippingAddress: data,
        status: 'PAID',
        subtotal,
        shippingCost: shipping,
        taxAmount: tax,
        total,
      });
      clearCart();
      navigate(`/order-success/${order.id}`);
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError('An error occurred while processing your order. Please try again.');
      setIsSubmitting(false);
    }
  };

  if (!user || items.length === 0) return null;

  const inputClass = "block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 dark:text-white dark:bg-slate-700 ring-1 ring-inset ring-slate-300 dark:ring-slate-600 focus:ring-2 focus:ring-inset focus:ring-green-600 sm:text-sm";
  const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1";

  return (
    <div className="max-w-6xl mx-auto py-8">
      <Link to="/cart" className="inline-flex items-center text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" /> {c.backToCart}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">{c.title}</h1>

          {error && (
            <div className="mb-8 p-4 rounded-md bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm font-medium">
              {error}
            </div>
          )}

          <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">{c.shippingInfo}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>{c.firstName}</label>
                  <input {...register('firstName')} className={inputClass} />
                  {errors.firstName && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>{c.lastName}</label>
                  <input {...register('lastName')} className={inputClass} />
                  {errors.lastName && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.lastName.message}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{c.streetAddress}</label>
                  <input {...register('street')} className={inputClass} />
                  {errors.street && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.street.message}</p>}
                </div>
                <div>
                  <label className={labelClass}>{c.city}</label>
                  <input {...register('city')} className={inputClass} />
                  {errors.city && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.city.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>{c.province}</label>
                    <select {...register('province')} className={`${inputClass} bg-white dark:bg-slate-700`}>
                      {Object.keys(CANADIAN_TAX_RATES).map(prov => (
                        <option key={prov} value={prov}>{prov}</option>
                      ))}
                    </select>
                    {errors.province && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.province.message}</p>}
                  </div>
                  <div>
                    <label className={labelClass}>{c.postalCode}</label>
                    <input {...register('postalCode')} placeholder="A1A 1A1" className={`${inputClass} uppercase`} />
                    {errors.postalCode && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.postalCode.message}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{c.payment}</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">{c.paymentDesc}</p>
              <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-md border border-slate-200 dark:border-slate-600 flex items-center justify-center text-slate-400 gap-2">
                <ShieldCheck className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{c.securePayment}</span>
              </div>
            </div>
          </form>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-8 sticky top-24">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{c.orderSummary}</h3>

            <ul className="divide-y divide-slate-200 dark:divide-slate-700 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {items.map((item) => (
                <li key={item.product.id} className="py-4 flex gap-4">
                  <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-16 object-cover rounded-md bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600" />
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">{item.product.name}</h4>
                    <div className="flex justify-between items-center mt-1 text-sm">
                      <span className="text-slate-500 dark:text-slate-400">Qty: {item.quantity}</span>
                      <span className="font-bold text-slate-900 dark:text-white">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-600 pt-6">
              <div className="flex justify-between">
                <span>{c.subtotal}</span>
                <span className="text-slate-900 dark:text-white font-medium">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>{c.shipping} {shipping === 0 && <span className="text-green-600 dark:text-green-400 font-bold ml-1">{c.free}</span>}</span>
                <span className="text-slate-900 dark:text-white font-medium">{formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span>{c.estimatedTax} ({selectedProvince})</span>
                <span className="text-slate-900 dark:text-white font-medium">{formatPrice(tax)}</span>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-600 flex justify-between items-center">
                <span className="text-base font-bold text-slate-900 dark:text-white">{c.total}</span>
                <span className="text-2xl font-bold text-green-700 dark:text-green-400">{formatPrice(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting}
              className="w-full mt-8 bg-green-600 text-white px-4 py-4 rounded-lg font-bold hover:bg-green-700 transition-colors focus:ring-4 focus:ring-green-200 shadow-sm flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> {c.processing}</>
              ) : (
                c.placeOrder
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
