import Link from "next/link";
import { CATEGORY_LABELS, Product } from "@/data/products";
import { formatPrice, STORE_CONFIG } from "@/config/store";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      {/* Clean product image with zero text/badge overlays (GMC compliant) */}
      <Link
        href={`/products/${product.slug}`}
        className="block aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <img
          src={product.images.primary}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="font-medium text-emerald-700">
            {CATEGORY_LABELS[product.category]}
          </span>
          <span
            className={
              product.availability === "in_stock"
                ? "font-medium text-slate-600"
                : "font-medium text-amber-700"
            }
          >
            {product.availability === "in_stock" ? "På lager" : "Utsolgt"}
          </span>
        </div>

        <h3 className="text-base font-semibold text-slate-900 group-hover:text-emerald-700">
          <Link href={`/products/${product.slug}`}>{product.title}</Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
          {product.shortTagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
          <span>250W</span>
          <span>·</span>
          <span>{product.specs.range.split(" ")[0]} km</span>
          <span>·</span>
          <span>{product.weightKg} kg</span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between">
            <p className="text-lg font-bold text-slate-900">
              {formatPrice(product.price)}
            </p>
            <span className="text-xs text-slate-500">Inkl. mva</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Gratis frakt · {STORE_CONFIG.payment.shortLabel}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-4 block w-full rounded-lg bg-slate-900 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Se detaljer
          </Link>
        </div>
      </div>
    </article>
  );
}
