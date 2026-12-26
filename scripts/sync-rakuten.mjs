import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const STRICT = process.argv.includes("--strict");
const APP_ID = (process.env.RAKUTEN_APP_ID ?? "").trim();
const AFFILIATE_ID = (process.env.RAKUTEN_AFFILIATE_ID ?? "").trim();
const ROOT = resolve(import.meta.dirname, "..");
const CATALOG_PATH = resolve(ROOT, "src/data/catalog.ts");
const OUT_PATH = resolve(ROOT, "src/data/live-rakuten.json");

if (!APP_ID) {
  console.log(
    "RAKUTEN_APP_ID not set — skipping live Rakuten Ichiba sync.\n" +
      "Get a free App ID at https://webservice.rakuten.co.jp/ and run:\n" +
      "  RAKUTEN_APP_ID=your_app_id npm run sync:rakuten",
  );
  process.exit(STRICT ? 1 : 0);
}

function extractCatalogQueries(source) {
  const items = [];
  const blockRe = /\{\s*id:\s*"([^"]+)"[\s\S]*?jpQuery:\s*"([^"]+)"/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    items.push({ id: match[1], jpQuery: match[2] });
  }
  return items;
}

function upgradeImageUrl(raw) {
  if (!raw || typeof raw !== "string") return undefined;
  return raw.replace(/\?_ex=\d+x\d+/, "?_ex=400x400");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchTopItem(query) {
  const url = new URL("https://app.rakuten.co.jp/services/api/IchibaItem/Search/20220601");
  url.searchParams.set("applicationId", APP_ID);
  if (AFFILIATE_ID) {
    url.searchParams.set("affiliateId", AFFILIATE_ID);
  }
  url.searchParams.set("keyword", query);
  url.searchParams.set("hits", "3");
  url.searchParams.set("imageFlag", "1");
  url.searchParams.set("availability", "1");
  url.searchParams.set("formatVersion", "2");

  const res = await fetch(url.toString(), { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for query "${query}"`);
  }
  const data = await res.json();
  const candidates = Array.isArray(data?.Items) ? data.Items : [];
  const best = candidates.find((it) => Number(it?.itemPrice) > 0);
  if (!best) return null;

  const firstImg = Array.isArray(best.mediumImageUrls) ? best.mediumImageUrls[0] : undefined;
  const imgUrl = typeof firstImg === "string" ? firstImg : firstImg?.imageUrl;

  return {
    jpYen: Number(best.itemPrice),
    imageUrl: upgradeImageUrl(imgUrl),
    rakutenUrl: best.affiliateUrl || best.itemUrl || undefined,
    shopName: best.shopName || undefined,
    updatedAt: new Date().toISOString().slice(0, 10),
  };
}

async function main() {
  const source = readFileSync(CATALOG_PATH, "utf8");
  const queries = extractCatalogQueries(source);
  console.log(`Syncing ${queries.length} items from Rakuten Ichiba API...`);

  const results = {};
  let ok = 0;

  for (let i = 0; i < queries.length; i += 1) {
    const { id, jpQuery } = queries[i];
    try {
      const entry = await fetchTopItem(jpQuery);
      if (entry) {
        results[id] = entry;
        ok += 1;
        console.log(`  [ok] ${id}: ¥${entry.jpYen}`);
      } else {
        console.log(`  [miss] ${id}: no in-stock match`);
      }
    } catch (err) {
      console.warn(`  [err] ${id}: ${err instanceof Error ? err.message : String(err)}`);
    }
    if (i < queries.length - 1) {
      await sleep(1100);
    }
  }

  const payload = {
    updatedAt: new Date().toISOString(),
    items: results,
  };
  writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(`Wrote ${ok}/${queries.length} live Rakuten entries to src/data/live-rakuten.json`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
