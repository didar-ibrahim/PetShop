import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { ShoppingCart, Tag } from 'lucide-react';
import { useTranslation } from '../../lib/useTranslation';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const { t } = useTranslation();

  const formattedPrice = new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(product.price / 100);

  return (
    <div className="group flex flex-col bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg dark:hover:shadow-slate-900/40 transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-slate-900/80 backdrop-blur-sm text-slate-800 dark:text-slate-200 shadow-sm">
            <Tag className="w-3 h-3" />
            {product.category}
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{product.name}</h3>
          <span className="font-bold text-green-700 dark:text-green-400 whitespace-nowrap">{formattedPrice}</span>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        {product.ingredients && (
          <div className="mb-4">
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500 mb-1 uppercase tracking-wider">{t.products.contains}</p>
            <div className="flex flex-wrap gap-1">
              {product.ingredients.map(ing => (
                <span key={ing} className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => addItem(product)}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 dark:bg-green-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-green-500 transition-colors focus:ring-4 focus:ring-slate-200 dark:focus:ring-green-800"
        >
          <ShoppingCart className="w-4 h-4" />
          {t.products.addToCart}
        </button>
      </div>
    </div>
  );
}
