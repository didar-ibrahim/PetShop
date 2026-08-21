import { mockProducts } from '../lib/data/products';
import ProductCard from '../components/products/ProductCard';
import { useTranslation } from '../lib/useTranslation';

export default function Products() {
  const { t } = useTranslation();
  const p = t.products;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{p.title}</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">{p.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
