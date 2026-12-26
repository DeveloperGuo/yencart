import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const DOCS_DIR = resolve(ROOT, "docs");
const CATALOG_PATH = resolve(ROOT, "src/data/catalog.ts");
const SITE_URL = (process.env.VITE_SITE_URL || "https://developerguo.github.io/yencart").replace(/\/+$/, "");

function escHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function extractCatalogSummary(source) {
  const items = [];
  const blockRe =
    /id:\s*"([^"]+)"[\s\S]*?name:\s*"([^"]+)"[\s\S]*?brand:\s*"([^"]+)"[\s\S]*?category:\s*"([^"]+)"[\s\S]*?whyWorthIt:\s*"([^"]+)"/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    items.push({
      id: match[1],
      name: match[2],
      brand: match[3],
      category: match[4],
      whyWorthIt: match[5],
    });
  }
  return items;
}

const ROUTES = [
  {
    slug: "hotel-delivery-label",
    title: "Amazon Japan Hotel Delivery Label Generator (English & Japanese) | YenCart",
    description:
      "Generate a copy-paste bilingual English/Japanese delivery note for shipping Amazon.co.jp orders straight to your hotel front desk in Tokyo, Osaka, or Kyoto.",
    heading: "Amazon Japan Hotel Delivery Label Generator",
    route: { tab: "tools" },
    schemaType: "SoftwareApplication",
    faqs: [
      {
        q: "Can I ship Amazon.co.jp orders directly to my hotel in Japan?",
        a: "Most major hotels (Hilton, Conrad, Marriott, Hyatt, and business hotels) accept prepaid Amazon.co.jp parcels for confirmed guests. Always confirm with the front desk first and include your passport name, check-in date, and reservation number.",
      },
      {
        q: "Should I pay in JPY or USD on Amazon Japan?",
        a: "Always pay in JPY at checkout and decline Amazon Currency Converter so your no-foreign-transaction-fee credit card handles the conversion at a sharper rate.",
      },
    ],
  },
  {
    slug: "konbini-hold-checker",
    title: "Lawson, FamilyMart & Amazon Locker Hold-Time Calculator | YenCart",
    description:
      "Check the exact safe order date window for Amazon Japan konbini and locker pickups so your parcel does not expire past the 3–4 day hold limit.",
    heading: "Konbini & Amazon Locker 3–4 Day Hold Calculator",
    route: { tab: "tools" },
    schemaType: "SoftwareApplication",
    faqs: [
      {
        q: "How long do Lawson and FamilyMart hold Amazon Japan packages?",
        a: "Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only 3–4 days after arrival before returning them to Amazon. Order 1–2 days before check-in or during your stay.",
      },
    ],
  },
  {
    slug: "japan-tax-free-2026",
    title: "Nov 2026 Japan Airport Tax-Free Refund vs. Amazon Japan Guide | YenCart",
    description:
      "How Japan's November 1, 2026 airport tax-free refund system affects tourists — and when skipping tax-free kiosks for Amazon Japan hotel delivery is cheaper and faster.",
    heading: "November 2026 Japan Tax-Free Refund vs. Amazon Japan",
    route: { tab: "tools" },
    schemaType: "FAQPage",
    faqs: [
      {
        q: "How did Japan tourist tax-free shopping change on November 1, 2026?",
        a: "Stores now charge full consumption tax upfront (10% general / 8% food) instead of waiving tax at the register. Tourists claim refunds at airport customs kiosks before checking bags, often minus ~1.5–2% processing fees.",
      },
      {
        q: "What items are not eligible for tourist tax-free in Japan anyway?",
        a: "Anything opened or used during your trip (sunscreen, skincare, umbrellas, totes, insulated mugs) and single-store purchases under ¥5,000 before tax do not qualify for tax-free refunds.",
      },
    ],
  },
  {
    slug: "j-beauty",
    title: "Best J-Beauty & Japanese Sunscreens on Amazon Japan (USD Compare) | YenCart",
    description:
      "Top Reddit-recommended Japanese sunscreens, hair masks, and serums (Biore UV, Anessa, Skin Aqua, Fino, Melano CC, Hada Labo) with live JPY-to-USD conversion.",
    heading: "Best J-Beauty & Japanese Sunscreens",
    category: "jbeauty",
    route: { tab: "finds", category: "jbeauty" },
  },
  {
    slug: "stationery",
    title: "Best Japanese Stationery & Fountain Pens to Buy in Japan | YenCart",
    description:
      "Curated Pilot Iroshizuku, Hobonichi, Sailor Pro Gear Slim, Uni Kuru Toga Dive, Jetstream Metal, Traveler's Notebook, and Midori MD finds for your Japan trip.",
    heading: "Best Japanese Stationery & Fountain Pens",
    category: "stationery",
    route: { tab: "finds", category: "stationery" },
  },
  {
    slug: "kitchen",
    title: "Best Japanese Chef Knives, Coffee Gear & BIFL Tools | YenCart",
    description:
      "Tojiro DP, Global G-2, Zojirushi mugs, Benriner mandolines, Green Bell G-1008 nail clippers, Hario V60, and Kai Select 100 shears worth ordering to your hotel.",
    heading: "Best Japanese Chef Knives, Coffee Gear & BIFL Tools",
    category: "kitchen",
    route: { tab: "finds", category: "kitchen" },
  },
  {
    slug: "bags-travel",
    title: "Best Japanese Luggage, Bags & One-Bag Travel Gear | YenCart",
    description:
      "Proteca carry-ons, Porter Yoshida bags, Montbell ultralight umbrellas, Marna Shupatto totes, MUJI packing cubes, and anello daypacks delivered to your Japan hotel.",
    heading: "Best Japanese Luggage, Bags & Travel Gear",
    category: "bags_travel",
    route: { tab: "finds", category: "bags_travel" },
  },
  {
    slug: "snacks",
    title: "Best Japanese Snacks & Omiyage to Ship to Your Hotel | YenCart",
    description:
      "Skip airport souvenir lines — Shiroi Koibito, Yoku Moku Cigare, regional KitKats, Uji matcha, Ichiran ramen kits, Tokyo Milk Cheese Factory, and Royce' price notes.",
    heading: "Best Japanese Snacks & Omiyage",
    category: "snacks",
    route: { tab: "finds", category: "snacks" },
  },
  {
    slug: "watches",
    title: "Best JDM Watches to Buy in Japan (Seiko, Casio, Citizen) | YenCart",
    description:
      "Japan domestic market watches including Seiko Alpinist SBDC091, Presage SARY123, Orient Star, G-Shock GW-5000U, Citizen PMD56, and Casio Oceanus T200.",
    heading: "Best JDM Watches in Japan",
    category: "watches",
    route: { tab: "finds", category: "watches" },
  },
];

function buildJsonLd(routeDef, canonicalUrl, catItems) {
  const blocks = [];
  if (routeDef.schemaType === "SoftwareApplication") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: routeDef.heading,
      applicationCategory: "TravelApplication",
      operatingSystem: "Any (Web Browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      url: canonicalUrl,
      description: routeDef.description,
    });
  }
  if (Array.isArray(routeDef.faqs) && routeDef.faqs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: routeDef.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  if (catItems && catItems.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: routeDef.heading,
      url: canonicalUrl,
      itemListElement: catItems.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${it.brand} ${it.name}`,
        description: it.whyWorthIt,
      })),
    });
  }
  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b)}</script>`)
    .join("\n    ");
}

function buildNoscriptHtml(routeDef, catItems) {
  const navLinks = ROUTES.map(
    (r) => `<li><a href="${SITE_URL}/${r.slug}/">${escHtml(r.heading)}</a></li>`,
  ).join("");
  const faqHtml = routeDef.faqs
    ? routeDef.faqs.map((f) => `<h3>${escHtml(f.q)}</h3><p>${escHtml(f.a)}</p>`).join("")
    : "";
  const listHtml =
    catItems && catItems.length > 0
      ? `<ul>${catItems.map((it) => `<li><strong>${escHtml(it.brand)} — ${escHtml(it.name)}</strong>: ${escHtml(it.whyWorthIt)}</li>`).join("")}</ul>`
      : "";
  return `<noscript><main style="max-width:760px;margin:24px auto;padding:0 16px;font-family:system-ui,sans-serif;">
      <h1>${escHtml(routeDef.heading)}</h1>
      <p>${escHtml(routeDef.description)}</p>
      ${listHtml}
      ${faqHtml}
      <h2>All Guides &amp; Categories</h2>
      <ul><li><a href="${SITE_URL}/">YenCart Home</a></li>${navLinks}</ul>
    </main></noscript>`;
}

function main() {
  const indexPath = resolve(DOCS_DIR, "index.html");
  const baseHtml = readFileSync(indexPath, "utf8");
  const cssMatch = baseHtml.match(/href="\.\/(assets\/[^"]+\.css)"/);
  const jsMatch = baseHtml.match(/src="\.\/(assets\/[^"]+\.js)"/);
  if (!cssMatch || !jsMatch) {
    throw new Error("Could not locate Vite built asset references in docs/index.html");
  }
  const cssAsset = cssMatch[1];
  const jsAsset = jsMatch[1];
  const allItems = extractCatalogSummary(readFileSync(CATALOG_PATH, "utf8"));

  // Enhance root docs/index.html with canonical + WebApplication JSON-LD + noscript links
  const rootCanonical = `${SITE_URL}/`;
  const rootJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "YenCart",
    applicationCategory: "ShoppingApplication",
    operatingSystem: "Any (Web Browser)",
    url: rootCanonical,
    description:
      "Order Japan exclusives, J-Beauty, stationery, knives, and omiyage on Amazon.co.jp straight to your hotel or konbini locker with USD comparisons and a live JPY-to-USD converter.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  });
  const rootNoscript = `<noscript><main style="max-width:760px;margin:24px auto;padding:0 16px;font-family:system-ui,sans-serif;">
      <h1>YenCart — Amazon Japan Hotel &amp; Konbini Shopping Guide</h1>
      <p>Order Japan favorites straight to your hotel or Lawson/FamilyMart locker with live JPY-to-USD math.</p>
      <ul>${ROUTES.map((r) => `<li><a href="${SITE_URL}/${r.slug}/">${escHtml(r.heading)}</a></li>`).join("")}</ul>
    </main></noscript>`;

  const enhancedRoot = baseHtml
    .replace(
      "</head>",
      `    <link rel="canonical" href="${rootCanonical}" />\n    <script type="application/ld+json">${rootJsonLd}</script>\n  </head>`,
    )
    .replace('<div id="app"></div>', `<div id="app"></div>\n    ${rootNoscript}`);
  writeFileSync(indexPath, enhancedRoot, "utf8");

  // Generate 9 pre-rendered static SEO/GEO pages
  for (const r of ROUTES) {
    const outDir = resolve(DOCS_DIR, r.slug);
    mkdirSync(outDir, { recursive: true });
    const canonical = `${SITE_URL}/${r.slug}/`;
    const catItems = r.category ? allItems.filter((it) => it.category === r.category) : [];
    const jsonLd = buildJsonLd(r, canonical, catItems);
    const noscript = buildNoscriptHtml(r, catItems);
    const pageHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escHtml(r.title)}</title>
    <meta name="description" content="${escHtml(r.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escHtml(r.title)}" />
    <meta property="og:description" content="${escHtml(r.description)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    ${jsonLd}
    <script>window.__YENCART_ROUTE__=${JSON.stringify(r.route)};</script>
    <script type="module" crossorigin src="../${jsAsset}"></script>
    <link rel="stylesheet" crossorigin href="../${cssAsset}">
  </head>
  <body style="background: #faf9f6; color: #14161b; margin: 0;">
    <div id="app"></div>
    ${noscript}
  </body>
</html>
`;
    writeFileSync(resolve(outDir, "index.html"), pageHtml, "utf8");
  }

  // Generate sitemap.xml and robots.txt
  const today = new Date().toISOString().slice(0, 10);
  const urls = [rootCanonical, ...ROUTES.map((r) => `${SITE_URL}/${r.slug}/`)];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u, i) => `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <priority>${i === 0 ? "1.0" : "0.8"}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  writeFileSync(resolve(DOCS_DIR, "sitemap.xml"), sitemapXml, "utf8");
  writeFileSync(
    resolve(DOCS_DIR, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
    "utf8",
  );

  console.log(`Pre-rendered ${ROUTES.length + 1} SEO/GEO routes + sitemap.xml + robots.txt into docs/`);
}

main();
