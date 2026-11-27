"use client";

import { useState } from "react";
import {
  CATEGORY_LABELS,
  Product,
  ProductCategory,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

interface ShopCatalogProps {
  products: Product[];
}

const CATEGORIES: Array<{ value: ProductCategory | "all"; label: string }> = [
  { value: "all", label: "Alle modeller" },
  { value: "city", label: CATEGORY_LABELS.city },
  { value: "mountain", label: CATEGORY_LABELS.mountain },
  { value: "folding", label: CATEGORY_LABELS.folding },
  { value: "hybrid", label: CATEGORY_LABELS.hybrid },
];

export function ShopCatalog({ products }: ShopCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | "all"
  >("all");

  const filtered =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filtrer etter kategori"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-emerald-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-emerald-600 hover:text-emerald-700"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Viser {filtered.length} av {products.length} el-sykler
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
