import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { STORE_CONFIG } from "@/config/store";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Alle el-sykler",
  description: `Se alle ${PRODUCTS.length} godkjente 250W el-sykler fra ${STORE_CONFIG.brandName}. Gratis levering i Norge og betaling ved levering (COD).`,
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Alle el-sykler
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Samtlige el-sykler er godkjent for bruk på offentlig vei i Norge (250W
          / 25 km/t). Prisene inkluderer 25 % mva, gratis frakt i hele Norge og
          trygg betaling ved levering ({STORE_CONFIG.payment.codFee} kr gebyr).
        </p>
      </div>

      <div className="mt-8">
        <ShopCatalog products={PRODUCTS} />
      </div>
    </div>
  );
}
