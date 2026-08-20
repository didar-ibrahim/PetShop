import { Product } from '../../types';
import { useCartStore } from '../../store/useCartStore';
import { ShoppingCart, Plus, Tag } from 'lucide-react';

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const formattedPrice = new Intl.NumberFormat('en-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(product.price / 100);

  return (
    <div className="group flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-200">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-slate-800 shadow-sm">
            <Tag className="w-3 h-3" />
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col flex-1 p-5">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{product.name}</h3>
          <span className="font-bold text-green-700 whitespace-nowrap">{formattedPrice}</span>
        </div>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">
          {product.description}
        </p>

        {product.ingredients && (
          <div className="mb-4">
            <p className="text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Contains</p>
            <div className="flex flex-wrap gap-1">
              {product.ingredients.map(ing => (
                <span key={ing} className="px-2 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600">
                  {ing}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => addItem(product)}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors focus:ring-4 focus:ring-slate-200"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
