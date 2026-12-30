

import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProductsCard from "@/components/ProductsCard";
import { bnNumber, getProducts } from "@/lib/api";

export default async function Home() {
  const products = await getProducts();

  const risers = products
    .filter((p) => p.change.dir === "up")
    .sort((a, b) => b.change.pct - a.change.pct)
    .slice(0, 6);

  const fallers = products
    .filter((p) => p.change.dir === "down")
    .sort((a, b) => a.change.pct - b.change.pct)
    .slice(0, 6);

  return (
    <div className="space-y-10">
      <Marquee />
      <Hero />

      {/* Section A: আজ দাম বেড়েছে */}
      <section className="mx-auto max-w-6xl w-[95%] space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          <span className="text-red-600">▲</span> আজ দাম বেড়েছে
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {risers.map((product) => (
            <ProductsCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section B: আজ দাম কমেছে */}
      <section className="mx-auto max-w-6xl w-[95%] space-y-4">
        <h2 className="text-xl font-bold text-gray-900">
          <span className="text-green-700">▼</span> আজ দাম কমেছে
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {fallers.map((product) => (
            <ProductsCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section C: সব পণ্য */}
      <section
        id="সব-পণ্য"
        className="mx-auto max-w-6xl w-[95%] scroll-mt-24 space-y-4"
      >
        <div>
          <h2 className="text-xl font-bold text-gray-900">সব পণ্য</h2>
          <p className="text-sm text-gray-600">
            মোট {bnNumber.format(products.length)}টি পণ্য দেখানো হচ্ছে
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductsCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}