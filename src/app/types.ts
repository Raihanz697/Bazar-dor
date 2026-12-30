// export interface Product {
//   id: number | string;
//   name: string;
//   unit: string;
//   price: number;
//   price_increase_percentage: number; // দাম বাড়লে positive মান থাকবে
//   image: string;
// }

export interface Category {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
}

export interface PriceChange {
  dir: "up" | "down" | "flat" | string;
  pct: number;
}

export interface Market {
  market: string;
  division: string;
  min: number;
  max: number;
}

export interface Product {
  id: number;
  slug: string;
  nameBn: string;
  category: string;
  categoryNameBn: string;
  categoryIcon: string;
  unit: "kg" | "litre" | "dozen" | "piece" | string;
  image: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  lastMonth: number;
  change: PriceChange;
  markets: Market[];
}