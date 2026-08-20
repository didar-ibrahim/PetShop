import { mockProducts } from '../lib/data/products';
import ProductCard from '../components/products/ProductCard';

export default function Products() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Shop Premium Supplies</h1>
        <p className="text-slate-600 mt-2 text-lg">Curated essentials for your pet's health and happiness.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
