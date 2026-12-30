// components/products.tsx
import PriceCard from './PriceCard';
import { Product } from '../app/types';

async function getAllProducts(): Promise<Product[]> {
  const res = await fetch('http://your-domain.com/api/bazardor/products', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch all products');
  }

  return res.json();
}

export default async function Products() {
  const products: Product[] = await getAllProducts();

  return (
    <div className="p-4 bg-gray-50">
      <h2 className="text-xl font-bold text-gray-800 mb-4">সকল পণ্য</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <PriceCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}