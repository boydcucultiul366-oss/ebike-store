"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductPurchaseBoxProps {
  product: Product;
}

export function ProductGallery({ product }: ProductPurchaseBoxProps) {
  const images =
    product.images.gallery.length > 0
      ? product.images.gallery
      : [product.images.primary];
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
        <img
          src={activeImage}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveImage(src)}
              className={`aspect-[4/3] overflow-hidden rounded-xl border bg-slate-100 transition-colors ${
                activeImage === src
                  ? "border-emerald-600 ring-2 ring-emerald-600/20"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <img
                src={src}
                alt={`${product.title} – bilde ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductAddToCart({ product }: ProductPurchaseBoxProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const isAvailable = product.availability === "in_stock";

  const handleAdd = () => {
    if (!isAvailable) return;
    addItem(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <label
          htmlFor="qty"
          className="text-sm font-medium text-slate-700"
        >
          Antall
        </label>
        <div className="inline-flex items-center rounded-lg border border-slate-300">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            aria-label="Reduser antall"
          >
            −
          </button>
          <input
            id="qty"
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) =>
              setQuantity(
                Math.max(1, Math.min(10, Number(e.target.value) || 1))
              )
            }
            className="w-12 border-x border-slate-300 py-2 text-center text-sm font-medium text-slate-900 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            aria-label="Øk antall"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!isAvailable}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Lagt i handlekurv
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              {isAvailable ? "Legg i handlekurv" : "Midlertidig utsolgt"}
            </>
          )}
        </button>

        {added && (
          <Link
            href="/checkout"
            className="inline-flex items-center justify-center rounded-lg border border-slate-900 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Gå til kassen
          </Link>
        )}
      </div>
    </div>
  );
}
