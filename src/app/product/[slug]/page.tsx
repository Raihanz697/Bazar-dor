import Link from "next/link";
import { notFound } from "next/navigation";
import { bnNumber, getProductBySlug, getUnitBn } from "@/lib/api";

interface ProductDetailsProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const priceDiff = product.today - product.yesterday;
  const minPrice = Math.min(...product.markets.map((m) => m.min));
  const maxPrice = Math.max(...product.markets.map((m) => m.max));
  const avgPrice = Math.round(
    product.markets.reduce((sum, m) => sum + (m.min + m.max) / 2, 0) /
      product.markets.length
  );

  const { pct } = product.change;

  return (
    <div className="mx-auto max-w-6xl w-[95%] space-y-6 py-8">
      {/* Top Summary */}
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-base-300 bg-base-100 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-base-200 text-4xl">
            {product.image}
          </div>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {product.nameBn}
              </h1>
              <Link
                href={`/category/${product.category}`}
                className="badge badge-outline border-green-700 text-green-700 hover:bg-green-700 hover:text-white"
              >
                {product.categoryIcon} {product.categoryNameBn}
              </Link>
            </div>
            <p className="text-sm text-gray-600">
              প্রতি {getUnitBn(product.unit)} · গতকালের তুলনায় আজ দাম{" "}
              <span className="font-semibold text-gray-900">
                {priceDiff === 0
                  ? "অপরিবর্তিত"
                  : priceDiff > 0
                    ? `বেড়েছে (${bnNumber.format(priceDiff)} টাকা)`
                    : `কমেছে (${bnNumber.format(Math.abs(priceDiff))} টাকা)`}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center rounded-2xl bg-base-200 px-6 py-4 text-center">
          <span className="text-xs text-gray-600">আজকের দাম</span>
          <span className="text-3xl font-bold text-gray-900">
            {bnNumber.format(product.today)}
          </span>
          <span className="text-xs text-gray-600">
            টাকা / {getUnitBn(product.unit)}
          </span>
          <span
            className={`mt-2 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              pct > 0
                ? "bg-red-100 text-red-600"
                : pct < 0
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-600"
            }`}
          >
            {pct > 0 ? "▲" : pct < 0 ? "▼" : "—"}{" "}
            {bnNumber.format(Math.abs(pct))}%
          </span>
        </div>
      </div>

      {/* Price Summary */}
      <div className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
        <h2 className="text-xl font-bold text-gray-900">দামের সারসংক্ষেপ</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-base-300 p-4">
            <p className="text-sm text-gray-600">সর্বনিম্ন দাম</p>
            <p className="mt-1 text-2xl font-bold text-green-700">
              {bnNumber.format(minPrice)}{" "}
              <span className="text-sm font-normal text-gray-700">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">সবচেয়ে কম দামের বাজার</p>
          </div>

          <div className="rounded-xl border border-base-300 p-4">
            <p className="text-sm text-gray-600">সর্বাধিক দাম</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {bnNumber.format(maxPrice)}{" "}
              <span className="text-sm font-normal text-gray-700">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">সবচেয়ে বেশি দামের বাজার</p>
          </div>

          <div className="rounded-xl border border-base-300 p-4">
            <p className="text-sm text-gray-600">গড় দাম</p>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {bnNumber.format(avgPrice)}{" "}
              <span className="text-sm font-normal text-gray-700">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              প্রতি {getUnitBn(product.unit)}-এর হিসাবে
            </p>
          </div>
        </div>
      </div>

      {/* বাজারভিত্তিক আজকের দাম */}
      <div className="space-y-4 rounded-2xl border border-base-300 bg-base-100 p-6">
        <h2 className="text-xl font-bold text-gray-900">
          বাজারভিত্তিক আজকের দাম
        </h2>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="bg-base-200 text-gray-800">
                <th>বাজার</th>
                <th>বিভাগ</th>
                <th>সর্বনিম্ন (টাকা)</th>
                <th>সর্বাধিক (টাকা)</th>
                <th>গড় (টাকা)</th>
              </tr>
            </thead>
            <tbody>
              {product.markets.map((m, idx) => (
                <tr key={idx}>
                  <td className="font-medium text-gray-900">{m.market}</td>
                  <td>{m.division}</td>
                  <td className="text-green-700 font-medium">
                    {bnNumber.format(m.min)}
                  </td>
                  <td className="text-red-600 font-medium">
                    {bnNumber.format(m.max)}
                  </td>
                  <td className="font-semibold">
                    {bnNumber.format(Math.round((m.min + m.max) / 2))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}