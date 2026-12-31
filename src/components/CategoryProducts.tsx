"use client";

import { useState } from "react";
import { Product } from "@/app/types";
import ProductsCard from "./ProductsCard";
import { bnNumber } from "@/lib/api";

type SortOption = "default" | "asc" | "desc";

export default function CategoryProducts({
  products,
}: {
  products: Product[];
}) {
  const [sort, setSort] = useState<SortOption>("default");

  const sortedProducts = [...products];
  if (sort === "asc") {
    sortedProducts.sort((a, b) => a.today - b.today);
  } else if (sort === "desc") {
    sortedProducts.sort((a, b) => b.today - a.today);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-gray-600">
          মোট {bnNumber.format(products.length)}টি পণ্য দেখানো হচ্ছে
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-sm text-gray-600">
            সাজান:
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="select select-bordered select-sm w-48 bg-base-100"
          >
            <option value="default">ডিফল্ট</option>
            <option value="asc">দাম: কম থেকে বেশি</option>
            <option value="desc">দাম: বেশি থেকে কম</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sortedProducts.map((product) => (
          <ProductsCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}