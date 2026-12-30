

import Link from "next/link";
import { Product } from "@/app/types";
import { bnNumber, getUnitBn } from "@/lib/api";

export default function ProductsCard({ product }: { product: Product }) {
  const { pct } = product.change;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col justify-between gap-4 rounded-2xl border border-base-300 bg-base-100 p-4 transition hover:border-green-700 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-base-200 text-2xl">
          {product.image}
        </span>
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-green-700">
            {product.nameBn}
          </h3>
          <p className="text-xs text-gray-500">
            প্রতি {getUnitBn(product.unit)}
          </p>
        </div>
      </div>

      <div className="flex items-end justify-between border-t border-base-200 pt-3">
        <div>
          <p className="text-xs text-gray-500">আজকের দাম</p>
          <p className="text-sm font-medium text-gray-800">
            <span className="text-xl font-bold text-gray-900">
              {bnNumber.format(product.today)}
            </span>{" "}
            টাকা
          </p>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
            pct > 0
              ? "bg-red-50 text-red-600"
              : pct < 0
                ? "bg-green-50 text-green-700"
                : "bg-gray-100 text-gray-600"
          }`}
        >
          {pct > 0 ? "▲" : pct < 0 ? "▼" : "—"}{" "}
          {bnNumber.format(Math.abs(pct))}%
        </span>
      </div>
    </Link>
  );
}