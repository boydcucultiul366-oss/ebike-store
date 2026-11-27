import { PRODUCTS } from "@/data/products";
import { formatFeedPrice, STORE_CONFIG } from "@/config/store";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const baseUrl = STORE_CONFIG.siteUrl;

  const itemsXml = PRODUCTS.map((product) => {
    const productLink = `${baseUrl}/products/${product.slug}`;
    const primaryImage = `${baseUrl}${product.images.primary}`;
    const additionalImages = product.images.gallery
      .filter((img) => img !== product.images.primary)
      .map(
        (img) =>
          `      <g:additional_image_link>${escapeXml(`${baseUrl}${img}`)}</g:additional_image_link>`
      )
      .join("\n");

    return `    <item>
      <g:id>${escapeXml(product.sku)}</g:id>
      <g:title>${escapeXml(product.title)}</g:title>
      <g:description>${escapeXml(product.description)}</g:description>
      <g:link>${escapeXml(productLink)}</g:link>
      <g:image_link>${escapeXml(primaryImage)}</g:image_link>${
        additionalImages ? `\n${additionalImages}` : ""
      }
      <g:availability>${escapeXml(product.availability)}</g:availability>
      <g:price>${escapeXml(formatFeedPrice(product.price))}</g:price>
      <g:condition>${escapeXml(product.condition)}</g:condition>
      <g:brand>${escapeXml(product.brand)}</g:brand>
      <g:mpn>${escapeXml(product.mpn)}</g:mpn>${
        product.gtin
          ? `\n      <g:gtin>${escapeXml(product.gtin)}</g:gtin>`
          : ""
      }
      <g:identifier_exists>${product.identifierExists ? "yes" : "no"}</g:identifier_exists>
      <g:color>${escapeXml(product.color)}</g:color>
      <g:google_product_category>${escapeXml(
        "Sporting Goods > Outdoor Recreation > Cycling > Bicycles"
      )}</g:google_product_category>
      <g:product_type>${escapeXml(product.productType)}</g:product_type>
      <g:shipping_weight>${product.weightKg} kg</g:shipping_weight>
      <g:shipping>
        <g:country>${escapeXml(STORE_CONFIG.businessAddress.countryCode)}</g:country>
        <g:service>Standard levering (Norge)</g:service>
        <g:price>${escapeXml(
          formatFeedPrice(STORE_CONFIG.shipping.shippingRate)
        )}</g:price>
      </g:shipping>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(STORE_CONFIG.brandName)} – Produktfeed (Norge)</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml(
      `Godkjente 250W el-sykler fra ${STORE_CONFIG.brandName} i Norge.`
    )}</description>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
    },
  });
}
