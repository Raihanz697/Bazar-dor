import { notFound } from "next/navigation";
import CategoryProducts from "@/components/CategoryProducts";
import { bnNumber, getProductsByCategory } from "@/lib/api";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const products = await getProductsByCategory(slug);

  if (!products || products.length === 0) {
    notFound();
  }

  const { categoryIcon, categoryNameBn } = products[0];

  return (
    <div className="mx-auto max-w-6xl w-[95%] space-y-8 py-8">
      <div className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-5">
        <span className="text-4xl">{categoryIcon}</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{categoryNameBn}</h1>
          <p className="text-sm text-gray-600">
            {bnNumber.format(products.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
          </p>
        </div>
      </div>

      <CategoryProducts products={products} />
    </div>
  );
}