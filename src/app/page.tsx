import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { STORE_CONFIG } from "@/config/store";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = PRODUCTS;

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              Lovlige 250W el-sykler for norske forhold · Gratis levering i Norge
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              El-sykler bygget for norske veier — betal trygt ved levering.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Utforsk vårt utvalg av {PRODUCTS.length} nøye utvalgte el-sykler
              for bypendling, terreng, sammenleggbar transport og landevei. Alle
              modeller leveres direkte til din adresse i Norge med{" "}
              <strong className="font-semibold text-slate-900">
                {STORE_CONFIG.payment.methodLabel}
              </strong>{" "}
              og 0 kr i oppkravsgebyr.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
              >
                Se alle el-sykler
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/payment-policy"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
              >
                Slik fungerer betaling ved levering
              </Link>
            </div>
          </div>

          {/* Trust bar */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Gratis frakt i hele Norge
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  {STORE_CONFIG.shipping.handlingDaysMin}–
                  {STORE_CONFIG.shipping.handlingDaysMax} virkedager behandling +{" "}
                  {STORE_CONFIG.shipping.transitDaysMin}–
                  {STORE_CONFIG.shipping.transitDaysMax} virkedager levering.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Package className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Kontant ved levering (COD)
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  Ingen forhåndsbetaling på nett. 0 kr i oppkravsgebyr.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  {STORE_CONFIG.returns.returnWindowDays} dagers returrett
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  0 kr returgebyr. Refusjon via bankoverføring innen{" "}
                  {STORE_CONFIG.returns.refundProcessingDays} virkedager.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Godkjent i Norge (EN 15194)
                </h2>
                <p className="mt-1 text-xs text-slate-600">
                  250W motor og 25 km/t assistanse. 2 års garanti og norsk
                  reklamasjonsrett.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured bikes */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Utvalgte el-sykler
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Alle priser inkluderer 25 % mva og gratis levering til din adresse
              i Norge.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Se alle {PRODUCTS.length} modeller
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* How COD works */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Enkel og trygg bestilling uten forhåndsbetaling
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Hos {STORE_CONFIG.brandName} betaler du først når el-sykkelen
              leveres. Ingen kortinformasjon lagres eller belastes i kassen.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "1. Bestill på nett",
                desc: "Velg el-sykkel, legg i handlekurven og oppgi leveringsadresse og e-post i kassen. Du mottar ordrebekreftelse på e-post med ditt ordrenummer.",
              },
              {
                step: "2. Rask utsendelse fra lager",
                desc: `Bestillinger behandles innen ${STORE_CONFIG.shipping.handlingDaysMin}–${STORE_CONFIG.shipping.handlingDaysMax} virkedager og sendes med sporing (${STORE_CONFIG.shipping.transitDaysMin}–${STORE_CONFIG.shipping.transitDaysMax} virkedager leveringstid i Norge).`,
              },
              {
                step: "3. Betal ved levering",
                desc: "Betal nøyaktig beløp i NOK ved mottak (0 kr i frakt og 0 kr i oppkravsgebyr). Sykkelen leveres 85–90 % ferdigmontert med norsk bruksanvisning.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
