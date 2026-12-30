import { Category, Product } from "@/app/types";

const API_URLS = [
  process.env.NEXT_PUBLIC_API_URL || "https://openapi.programming-hero.com/api/bazardor",
  "https://api.api-store.workers.dev/api/bazardor",
  "https://api.abcz.workers.dev/api/bazardor",
];

async function fetchWithFallback<T>(endpoint: string): Promise<T> {
  for (const baseUrl of API_URLS) {
    try {
      const res = await fetch(`${baseUrl}${endpoint}`, {
        next: { revalidate: 120 },
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // পরের ব্যাকআপ API ট্রাই করবে
    }
  }
  throw new Error(`Failed to fetch ${endpoint} from all APIs`);
}

export async function getCategories(): Promise<Category[]> {
  return fetchWithFallback<Category[]>("/categories");
}

export async function getProducts(): Promise<Product[]> {
  return fetchWithFallback<Product[]>("/products");
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  return fetchWithFallback<Product[]>(`/products?category=${slug}`);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

// বাংলা সংখ্যা ফরম্যাটার (যেমন: 1850 -> ১,৮৫০)
export const bnNumber = new Intl.NumberFormat("bn-BD");

// ইউনিট বাংলায় কনভার্ট করার ম্যাপ
export const unitBn: Record<string, string> = {
  kg: "কেজি",
  litre: "লিটার",
  dozen: "ডজন",
  piece: "পিস",
};

export function getUnitBn(unit: string): string {
  return unitBn[unit] || unit;
}

// আজকের বাংলা তারিখ
export function getTodayBnDate(): string {
  return new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}