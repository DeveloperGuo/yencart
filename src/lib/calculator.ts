import { MARKETS, type CategoryId } from "../config/markets";
import type { CatalogItem } from "../data/catalog";

export interface HaulEntry {
  id: string;
  name: string;
  category: CategoryId;
  jpYen: number;
  usUsd: number;
  quantity: number;
}

export interface TripHaulResult {
  itemCount: number;
  subtotalYen: number;
  subtotalUsd: number;
  usComparisonUsd: number;
  netSavingsUsd: number;
  savingsPct: number;
  allowanceUsd: number;
  allowanceRemainingUsd: number;
  withinAllowance: boolean;
  verdict: "great_haul" | "solid_savings" | "check_us" | "empty";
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
  opts: { tag?: string } = {},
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

export function calculateTripHaul(
  entries: readonly HaulEntry[],
  opts: { fxYenPerUsd?: number; allowanceUsd?: number } = {},
): TripHaulResult {
  const fx =
    opts.fxYenPerUsd && Number.isFinite(opts.fxYenPerUsd) && opts.fxYenPerUsd > 0
      ? opts.fxYenPerUsd
      : MARKETS.jp.defaultFxToUsd;
  const allowanceUsd =
    opts.allowanceUsd && Number.isFinite(opts.allowanceUsd) && opts.allowanceUsd > 0
      ? opts.allowanceUsd
      : MARKETS.jp.usDutyFreeAllowanceUsd;

  const valid = entries.filter((e) => e.quantity > 0);
  if (valid.length === 0) {
    return {
      itemCount: 0,
      subtotalYen: 0,
      subtotalUsd: 0,
      usComparisonUsd: 0,
      netSavingsUsd: 0,
      savingsPct: 0,
      allowanceUsd,
      allowanceRemainingUsd: allowanceUsd,
      withinAllowance: true,
      verdict: "empty",
      verdictLabel: "Add items to track your Japan hotel haul and $800 US duty-free allowance.",
    };
  }

  let itemCount = 0;
  let subtotalYen = 0;
  let usComparisonUsd = 0;

  for (const entry of valid) {
    itemCount += entry.quantity;
    subtotalYen += Math.max(0, entry.jpYen) * entry.quantity;
    usComparisonUsd += Math.max(0, entry.usUsd) * entry.quantity;
  }

  const subtotalUsd = subtotalYen / fx;
  const netSavingsUsd = usComparisonUsd - subtotalUsd;
  const savingsPct = usComparisonUsd > 0 ? (netSavingsUsd / usComparisonUsd) * 100 : 0;
  const allowanceRemainingUsd = allowanceUsd - subtotalUsd;
  const withinAllowance = allowanceRemainingUsd >= 0;

  let verdict: TripHaulResult["verdict"];
  let verdictLabel: string;

  if (netSavingsUsd >= 30 || savingsPct >= 25) {
    verdict = "great_haul";
    verdictLabel = withinAllowance
      ? `Strong Japan haul — saving ~$${netSavingsUsd.toFixed(0)} vs. US retail and still inside your $${allowanceUsd} duty-free allowance.`
      : `Saving ~$${netSavingsUsd.toFixed(0)} vs. US retail — note you are $${Math.abs(allowanceRemainingUsd).toFixed(0)} over the $${allowanceUsd} US duty-free limit.`;
  } else if (netSavingsUsd > 0) {
    verdict = "solid_savings";
    verdictLabel = withinAllowance
      ? `Solid ~$${netSavingsUsd.toFixed(0)} savings with ¥0 hotel/konbini delivery and no tax-free kiosk wait.`
      : `Saving ~$${netSavingsUsd.toFixed(0)} vs. US — keep an eye on the $${allowanceUsd} US duty-free limit.`;
  } else {
    verdict = "check_us";
    verdictLabel = "Near or above US retail — double-check live Amazon JP vs. US Prime prices before packing it.";
  }

  return {
    itemCount,
    subtotalYen,
    subtotalUsd,
    usComparisonUsd,
    netSavingsUsd,
    savingsPct,
    allowanceUsd,
    allowanceRemainingUsd,
    withinAllowance,
    verdict,
    verdictLabel,
  };
}

function parseIsoDay(iso: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const dt = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return Number.isNaN(dt) ? null : dt;
}

function formatIsoDay(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function evaluateKonbiniWindow(
  checkInIso: string,
  checkOutIso: string,
  orderDateIso: string,
): KonbiniCheckResult {
  const checkIn = parseIsoDay(checkInIso);
  const checkOut = parseIsoDay(checkOutIso);
  const orderDate = parseIsoDay(orderDateIso);

  if (checkIn === null || checkOut === null || orderDate === null || checkOut < checkIn) {
    return {
      status: "invalid",
      message: "Enter valid check-in, check-out, and planned order dates.",
      recommendedOrderWindow: "—",
    };
  }

  const earliestRecommended = checkIn - 2 * DAY_MS;
  const latestRecommended = Math.max(earliestRecommended, checkOut - 2 * DAY_MS);
  const recommendedOrderWindow = `${formatIsoDay(earliestRecommended)} to ${formatIsoDay(latestRecommended)}`;

  const estArrival = orderDate + 1.5 * DAY_MS;
  const estReturnCutoff = estArrival + 3 * DAY_MS;

  if (estReturnCutoff < checkIn) {
    return {
      status: "too_early",
      message:
        "Too early: Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only 3–4 days. This order risks being returned before you land.",
      recommendedOrderWindow,
    };
  }

  if (estArrival > checkOut) {
    return {
      status: "too_late",
      message:
        "Too late: standard delivery may arrive after you check out. Order earlier or ship to your next hotel.",
      recommendedOrderWindow,
    };
  }

  return {
    status: "safe",
    message:
      "Good window: your parcel should arrive inside the 3–4 day konbini/locker hold window during your stay.",
    recommendedOrderWindow,
  };
}

export function formatHotelDeliveryNote(opts: {
  guestName: string;
  checkIn: string;
  reservationNumber?: string;
}): string {
  const name = opts.guestName.trim() || "YOUR NAME (AS ON PASSPORT)";
  const date = opts.checkIn.trim() || "YYYY-MM-DD";
  const res = opts.reservationNumber?.trim() || "CONFIRMATION #";

  return [
    `【Hotel Delivery Note / ホテル配送メモ】`,
    `Guest Name (宿泊者名): ${name}`,
    `Check-in Date (チェックイン日): ${date}`,
    `Reservation # (予約番号): ${res}`,
    ``,
    `To Front Desk / フロントデスク御中:`,
    `Could you please hold this Amazon.co.jp parcel until my check-in? Thank you!`,
    `チェックイン日までお荷物をお預かりいただけますと幸いです。よろしくお願いいたします。`,
  ].join("\n");
}
