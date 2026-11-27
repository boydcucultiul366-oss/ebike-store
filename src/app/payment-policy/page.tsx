import type { Metadata } from "next";
import { STORE_CONFIG } from "@/config/store";

export const metadata: Metadata = {
  title: "Betaling (Kontant ved levering / COD)",
  description: `Hos ${STORE_CONFIG.brandName} betaler du trygt med Kontant ved levering (COD) i NOK uten gebyrer eller forskuddsbetaling.`,
};

export default function PaymentPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Betalingsvilkår – Kontant ved levering (COD)
      </h1>
      <p className="mt-3 text-sm text-slate-500">
        Gjelder for alle bestillinger hos {STORE_CONFIG.legalBusinessName} (
        {STORE_CONFIG.domain})
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            1. Godkjent betalingsmåte
          </h2>
          <p className="mt-2">
            Hos {STORE_CONFIG.brandName} tilbyr vi utelukkende{" "}
            <strong>{STORE_CONFIG.payment.methodLabel}</strong>. Du trenger ikke
            å oppgi kortnummer eller betale på forhånd i nettbutikken.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            2. Valuta og priser
          </h2>
          <p className="mt-2">
            Alle priser oppgis i{" "}
            <strong>norske kroner ({STORE_CONFIG.currency})</strong> og
            inkluderer {STORE_CONFIG.vatRatePercent} % merverdiavgift (mva).
            Totalbeløpet som vises i kassen og på ordrebekreftelsen er det
            eksakte beløpet du betaler ved levering.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            3. Ingen gebyrer eller forskuddsbetaling
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong>Oppkravsgebyr (COD-gebyr):</strong>{" "}
              {STORE_CONFIG.payment.codFee} kr.
            </li>
            <li>
              <strong>Frakt i Norge:</strong>{" "}
              {STORE_CONFIG.shipping.shippingRate} kr (gratis frakt).
            </li>
            <li>
              <strong>Forskuddsbetaling:</strong> 0 kr belastes på nett ved
              bestilling.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            4. Ordrebekreftelse og kvittering
          </h2>
          <p className="mt-2">
            Straks du fullfører bestillingen i kassen får du et unikt
            ordrenummer og en skriftlig ordrebekreftelse på e-post. Endelig
            kvittering utstedes ved betaling ved levering.
          </p>
          <p className="mt-2">
            Har du spørsmål om betaling? Kontakt oss på{" "}
            <a
              href={`mailto:${STORE_CONFIG.supportEmail}`}
              className="font-medium text-emerald-700 underline"
            >
              {STORE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
