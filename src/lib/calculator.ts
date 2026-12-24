import { MARKETS, type CategoryId, type MarketId } from "../config/markets";
import type { CatalogItem } from "../data/catalog";

export type BuyerMode = "ship_us" | "in_japan";

export interface BundleEntry {
  id: string;
  name: string;
  category: CategoryId;
  jpYen: number;
  usUsd: number;
  weightUnits: number;
  quantity: number;
}

export interface BundleResult {
  mode: BuyerMode;
  itemCount: number;
  subtotalYen: number;
  subtotalUsd: number;
  estimatedShippingUsd: number;
  shippingPerItemUsd: number;
  estimatedDutyUsd: number;
  totalLandedUsd: number;
  usComparisonUsd: number;
  netSavingsUsd: number;
  savingsPct: number;
  verdict: "great_deal" | "modest_savings" | "buy_us" | "empty";
  verdictLabel: string;
}

export interface KonbiniCheckResult {
  status: "safe" | "too_early" | "too_late" | "invalid";
  message: string;
  recommendedOrderWindow: string;
}

export interface DealHubLink {
  id: string;
  title: string;
  subtitle: string;
  path: string;
  node?: string;
  cta: string;
  highlight?: boolean;
}

export interface SaleCalendarEvent {
  window: string;
  name: string;
  tip: string;
}

export const DEAL_HUBS: readonly DealHubLink[] = [
  {
    id: "goldbox",
    title: "Today's Daily Deals (Goldbox)",
    subtitle: "Live flash discounts across Japanese electronics, skincare, stationery, and daily goods.",
    path: "/gp/goldbox",
    cta: "Open Daily Deals →",
    highlight: true,
  },
  {
    id: "smilesale",
    title: "Smile Sale Event Hub",
    subtitle: "Amazon Japan's recurring seasonal multi-day discount festivals.",
    path: "/events/smilesale",
    cta: "Open Smile Sale →",
  },
  {
    id: "amazonpoints",
    title: "Amazon Points & Bonus Deals",
    subtitle: "Check your Amazon Points balance and browse point-earning offers (Point-Up multipliers activate during major sales).",
    path: "/amazonpoints",
    cta: "Open Amazon Points →",
  },
  {
    id: "bestsellers-beauty",
    title: "Top J-Beauty Best Sellers",
    subtitle: "Most popular Japanese sunscreens, serums, hair masks, and drugstore staples right now.",
    path: "/gp/bestsellers/beauty",
    cta: "Browse J-Beauty →",
  },
  {
    id: "bestsellers-stationery",
    title: "Top Japanese Stationery",
    subtitle: "Best-selling fountain pens, inks, planners, and mechanical pencils on Amazon Japan.",
    path: "/gp/bestsellers/office-products",
    cta: "Browse Stationery →",
  },
  {
    id: "node-home",
    title: "Home & Kitchen Essentials",
    subtitle: "Compact Japanese cutlery, cookware, coffee gear, and organizers.",
    path: "/b",
    node: "3828871",
    cta: "Browse Home →",
  },
  {
    id: "node-food",
    title: "Food, Matcha & Pantry",
    subtitle: "Great for hotel/konbini pickup — Uji matcha, teas, coffee, and Japanese snacks.",
    path: "/b",
    node: "57239051",
    cta: "Browse Pantry →",
  },
];

export const SALE_CALENDAR: readonly SaleCalendarEvent[] = [
  { window: "Early Jan", name: "New Year Hatsuri (初売り)", tip: "Best for fukubukuro lucky bags & kitchen/home bundles." },
  { window: "Mar", name: "Spring New Life Smile Sale", tip: "Deep discounts on stationery, luggage, and travel gear." },
  { window: "Late Apr – May", name: "Golden Week Smile Sale", tip: "Strong deals on UV skincare & summer travel essentials." },
  { window: "Mid Jul", name: "Amazon JP Prime Day", tip: "Deepest cuts on watches, tech, and household multi-packs." },
  { window: "Oct", name: "Prime Appreciation Sale (感謝祭)", tip: "Early autumn restock + Point-Up bonus multipliers." },
  { window: "Late Nov – Dec", name: "Black Friday Japan", tip: "Year-low pricing across knives, pens, books, and gifts." },
];

export function buildAmazonJpEventUrl(
  path: string,
  opts: { tag?: string; node?: string } = {},
): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const params = new URLSearchParams();
  if (opts.node?.trim()) {
    params.set("node", opts.node.trim());
  }
  if (MARKETS.jp.englishLangParam) {
    params.set("language", MARKETS.jp.englishLangParam);
  }
  if (opts.tag?.trim()) {
    params.set("tag", opts.tag.trim());
  }
  return `https://${MARKETS.jp.amazonDomain}${normalizedPath}?${params.toString()}`;
}

export function buildAmazonJpUrl(
  item: Pick<CatalogItem, "jpQuery" | "asinJp" | "market">,
  opts: { tag?: string; ddpOnly?: boolean } = {},
): string {
  const market = MARKETS[item.market] ?? MARKETS.jp;
  const params = new URLSearchParams();
  if (market.englishLangParam) {
    params.set("language", market.englishLangParam);
  }
  if (opts.tag?.trim()) {
    params.set("tag", opts.tag.trim());
  }
  if (item.asinJp?.trim()) {
    const qs = params.toString();
    return `https://${market.amazonDomain}/dp/${encodeURIComponent(item.asinJp.trim())}${qs ? `?${qs}` : ""}`;
  }
  params.set("k", item.jpQuery);
  if (opts.ddpOnly && market.amazonDirectMerchantId) {
    params.set("emi", market.amazonDirectMerchantId);
  }
  return `https://${market.amazonDomain}/s?${params.toString()}`;
}

export function buildAmazonUsUrl(
  item: Pick<CatalogItem, "usQuery" | "asinUs">,
  opts: { tag?: string } = {},
): string {
  const params = new URLSearchParams();
  if (opts.tag?.trim()) {
    params.set("tag", opts.tag.trim());
  }
  if (item.asinUs?.trim()) {
    const qs = params.toString();
    return `https://www.amazon.com/dp/${encodeURIComponent(item.asinUs.trim())}${qs ? `?${qs}` : ""}`;
  }
  params.set("k", item.usQuery);
  return `https://www.amazon.com/s?${params.toString()}`;
}

export function calculateBundle(
  entries: readonly BundleEntry[],
  opts: { mode: BuyerMode; fxYenPerUsd: number; marketId?: MarketId },
): BundleResult {
  const market = MARKETS[opts.marketId ?? "jp"];
  const fx = Number.isFinite(opts.fxYenPerUsd) && opts.fxYenPerUsd > 0 ? opts.fxYenPerUsd : market.defaultFxToUsd;

  let itemCount = 0;
  let totalWeight = 0;
  let subtotalYen = 0;
  let usComparisonUsd = 0;
  let estimatedDutyUsd = 0;

  for (const e of entries) {
    const qty = Math.max(0, Math.floor(e.quantity));
    if (qty === 0) continue;
    const lineYen = Math.max(0, e.jpYen) * qty;
    const lineUsd = lineYen / fx;
    const dutyRate = market.categoryDutyRates[e.category] ?? 0.1;

    itemCount += qty;
    totalWeight += Math.max(0.25, e.weightUnits) * qty;
    subtotalYen += lineYen;
    usComparisonUsd += Math.max(0, e.usUsd) * qty;
    if (opts.mode === "ship_us") {
      estimatedDutyUsd += lineUsd * dutyRate;
    }
  }

  if (itemCount === 0) {
    return {
      mode: opts.mode,
      itemCount: 0,
      subtotalYen: 0,
      subtotalUsd: 0,
      estimatedShippingUsd: 0,
      shippingPerItemUsd: 0,
      estimatedDutyUsd: 0,
      totalLandedUsd: 0,
      usComparisonUsd: 0,
      netSavingsUsd: 0,
      savingsPct: 0,
      verdict: "empty",
      verdictLabel: "Add items from the catalog or enter a custom item below.",
    };
  }

  const subtotalUsd = subtotalYen / fx;
  const estimatedShippingUsd =
    opts.mode === "in_japan"
      ? 0
      : market.baseShippingUsd + Math.max(0, totalWeight - 1) * market.extraItemShippingUsd;
  const totalLandedUsd = subtotalUsd + estimatedShippingUsd + estimatedDutyUsd;
  const netSavingsUsd = usComparisonUsd - totalLandedUsd;
  const savingsPct = usComparisonUsd > 0 ? (netSavingsUsd / usComparisonUsd) * 100 : 0;
  const shippingPerItemUsd = estimatedShippingUsd / itemCount;

  let verdict: BundleResult["verdict"];
  let verdictLabel: string;
  if (netSavingsUsd >= 15 || savingsPct >= 18) {
    verdict = "great_deal";
    verdictLabel =
      opts.mode === "in_japan"
        ? "Strong In-Japan pickup — ¥0 international shipping & no US duty."
        : "Worth ordering from Amazon JP — bundle beats US retail even with DDP.";
  } else if (netSavingsUsd >= 0) {
    verdict = "modest_savings";
    verdictLabel =
      opts.mode === "in_japan"
        ? "Modest savings — check convenience vs. luggage space."
        : "Borderline — add 1–2 lightweight stationery/J-Beauty fillers to amortize the $22 base box.";
  } else {
    verdict = "buy_us";
    verdictLabel =
      opts.mode === "in_japan"
        ? "Higher than typical US price — compare live before ordering."
        : "Buy on Amazon US Prime (or bundle more items) — shipping wipes out savings on this cart.";
  }

  return {
    mode: opts.mode,
    itemCount,
    subtotalYen,
    subtotalUsd,
    estimatedShippingUsd,
    shippingPerItemUsd,
    estimatedDutyUsd,
    totalLandedUsd,
    usComparisonUsd,
    netSavingsUsd,
    savingsPct,
    verdict,
    verdictLabel,
  };
}

function parseIsoDay(iso: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso.trim())) return null;
  const [y, m, d] = iso.trim().split("-").map(Number);
  const ts = Date.UTC(y, m - 1, d);
  return Number.isNaN(ts) ? null : ts;
}

function formatIsoDay(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

export function evaluateKonbiniWindow(
  checkInIso: string,
  checkOutIso: string,
  orderDateIso: string,
): KonbiniCheckResult {
  const checkIn = parseIsoDay(checkInIso);
  const checkOut = parseIsoDay(checkOutIso);
  const order = parseIsoDay(orderDateIso);
  if (checkIn === null || checkOut === null || order === null || checkOut < checkIn) {
    return {
      status: "invalid",
      message: "Enter valid check-in, check-out, and planned order dates.",
      recommendedOrderWindow: "Order 1–2 days before arrival.",
    };
  }

  const DAY = 86_400_000;
  // Assume ~1–2 days domestic Amazon JP shipping + 3-day Konbini hold.
  const estDelivery = order + DAY;
  const holdExpiry = estDelivery + 3 * DAY;
  const windowStart = formatIsoDay(checkIn - 2 * DAY);
  const windowEnd = formatIsoDay(Math.max(checkIn - 2 * DAY, checkOut - 2 * DAY));
  const recommendedOrderWindow = `${windowStart} to ${windowEnd}`;

  if (holdExpiry < checkIn) {
    return {
      status: "too_early",
      message: `Risky: Konbinis/lockers only hold packages ~3–4 days. An order placed ${orderDateIso} would likely expire around ${formatIsoDay(holdExpiry)} before you check in on ${checkInIso}.`,
      recommendedOrderWindow,
    };
  }
  if (estDelivery > checkOut) {
    return {
      status: "too_late",
      message: `Too late: Estimated delivery (${formatIsoDay(estDelivery)}) may arrive after check-out (${checkOutIso}). Order earlier or pick a locker near your next hotel.`,
      recommendedOrderWindow,
    };
  }
  return {
    status: "safe",
    message: `Good window: Assuming ~1-day JP shipping, delivery hits ~${formatIsoDay(estDelivery)} and holds through ~${formatIsoDay(holdExpiry)} during your stay.`,
    recommendedOrderWindow,
  };
}

export function formatHotelDeliveryNote(opts: {
  guestName: string;
  checkIn: string;
  reservationNumber: string;
}): string {
  const name = opts.guestName.trim() || "YOUR FULL NAME (as on passport)";
  const date = opts.checkIn.trim() || "YYYY-MM-DD";
  const res = opts.reservationNumber.trim() || "RESERVATION #";
  return [
    `Address Line 2 / Delivery Note:`,
    `Guest: ${name} | Check-in: ${date} | Res: ${res}`,
    ``,
    `Optional Japanese message for hotel front desk email:`,
    `宿泊予定の ${name} と申します（チェックイン: ${date} / 予約番号: ${res}）。`,
    `Amazon.co.jpからの荷物（1箱）をホテル宛にお送りしてもよろしいでしょうか？`,
    `お忙しいところ恐縮ですが、ご確認をお願いいたします。`,
  ].join("\n");
}
