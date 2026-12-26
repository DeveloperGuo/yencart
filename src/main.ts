import "./styles.css";
import { MARKETS, type CategoryId } from "./config/markets";
import { SITE_CONFIG } from "./config/site";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  CATEGORY_MAP,
  type CatalogItem,
} from "./data/catalog";
import {
  DEAL_HUBS,
  SALE_CALENDAR,
  buildAmazonJpEventUrl,
  buildAmazonJpUrl,
  buildAmazonUsUrl,
  calculateTripHaul,
  evaluateKonbiniWindow,
  formatHotelDeliveryNote,
  type HaulEntry,
} from "./lib/calculator";
import {
  DEFAULT_FX_RATE,
  fetchLiveJpyRate,
  jpyToUsd,
  loadCachedFx,
  quickCompareJpVsUs,
  usdToJpy,
  type FxQuote,
} from "./lib/fx";
import { buildShareUrl, parseUrlState, type AppTab } from "./lib/urlState";
import { renderItemThumb } from "./ui/thumbnails";

declare global {
  interface Window {
    __YENCART_ROUTE__?: {
      tab?: AppTab;
      category?: CategoryId | "all";
    };
  }
}

type ActiveTab = AppTab;
type SortMode = "biggest_usd_saved" | "biggest_pct" | "lowest_jp" | "featured" | "exclusives_first";

const VALID_CATEGORY_IDS = CATEGORIES.map((c) => c.id);
const SSG_ROUTE = typeof window !== "undefined" ? window.__YENCART_ROUTE__ : undefined;
const initialUrlState =
  typeof window !== "undefined"
    ? parseUrlState(window.location.search, window.location.hash, VALID_CATEGORY_IDS)
    : {
        tab: "finds" as ActiveTab,
        category: "all" as const,
        search: "",
        exclusivesOnly: false,
        sortBy: undefined,
        noPrices: false,
        personal: false,
      };

const initialHasExplicitTab =
  typeof window !== "undefined" &&
  (Boolean(window.location.hash) || new URLSearchParams(window.location.search).has("tab"));
const initialHasExplicitCat =
  typeof window !== "undefined" && new URLSearchParams(window.location.search).has("cat");

const EFFECTIVE_INITIAL_TAB: ActiveTab = initialHasExplicitTab
  ? initialUrlState.tab
  : SSG_ROUTE?.tab ?? initialUrlState.tab;
const EFFECTIVE_INITIAL_CATEGORY: CategoryId | "all" = initialHasExplicitCat
  ? initialUrlState.category
  : SSG_ROUTE?.category ?? initialUrlState.category;

const PERSONAL_MODE = initialUrlState.personal;
const ACTIVE_JP_TAG = PERSONAL_MODE ? "" : SITE_CONFIG.jpTag;
const ACTIVE_US_TAG = PERSONAL_MODE ? "" : SITE_CONFIG.usTag;

const PRICES_ENABLED = SITE_CONFIG.showReferencePrices && !initialUrlState.noPrices;
const DEFAULT_SORT: SortMode = PRICES_ENABLED ? "biggest_usd_saved" : "featured";
const ALLOWED_SORTS: readonly SortMode[] = PRICES_ENABLED
  ? ["biggest_usd_saved", "biggest_pct", "lowest_jp", "featured"]
  : ["featured", "exclusives_first"];

function resolveInitialSort(raw?: string): SortMode {
  if (raw && (ALLOWED_SORTS as readonly string[]).includes(raw)) {
    return raw as SortMode;
  }
  return DEFAULT_SORT;
}

interface AppState {
  tab: ActiveTab;
  category: CategoryId | "all";
  search: string;
  exclusivesOnly: boolean;
  sortBy: SortMode;
  fxYenPerUsd: number;
  fxQuote: FxQuote;
  fxOpen: boolean;
  fxJpInput: string;
  fxUsConvertInput: string;
  fxUsCompareInput: string;
  fxActiveItem: CatalogItem | null;
  haul: HaulEntry[];
  guestName: string;
  checkIn: string;
  checkOut: string;
  orderDate: string;
  reservationNumber: string;
}

function addDaysIso(baseIso: string, delta: number): string {
  const [y, m, d] = baseIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.toISOString().slice(0, 10);
}

function parseTabFromHash(hash: string): ActiveTab {
  return parseUrlState("", hash, VALID_CATEGORY_IDS).tab;
}

function getCurrentShareUrl(): string {
  if (typeof window === "undefined") return "";
  return buildShareUrl(
    window.location.href,
    {
      tab: state.tab,
      category: state.category,
      search: state.search,
      exclusivesOnly: state.exclusivesOnly,
      sortBy: state.sortBy,
      noPrices: initialUrlState.noPrices,
      personal: PERSONAL_MODE,
    },
    DEFAULT_SORT,
  );
}

let userNavigatedOrFiltered = false;

function syncUrlState(): void {
  if (typeof window === "undefined") return;
  if (SSG_ROUTE && !userNavigatedOrFiltered) return;
  const next = getCurrentShareUrl();
  if (next && next !== window.location.href) {
    window.history.replaceState(null, "", next);
  }
}

function formatFxSource(source: FxQuote["source"]): string {
  if (source === "live") return "Live rate";
  if (source === "cached") return "Cached rate";
  return "Est. rate";
}

function formatRateLabel(rate: number): string {
  return Number.isInteger(rate) ? String(rate) : rate.toFixed(rate < 200 ? 1 : 0);
}

function formatUsdInput(n: number): string {
  return n > 0 ? n.toFixed(2) : "";
}

function formatJpyInput(n: number): string {
  return n > 0 ? String(Math.round(n)) : "";
}

function usd(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
}

function usdWhole(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
}

function yen(n: number): string {
  return `¥${Math.round(n).toLocaleString("en-US")}`;
}

function esc(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const todayIso = new Date().toISOString().slice(0, 10);
const initialCachedFx = loadCachedFx();
const initialRate = initialCachedFx?.rate ?? DEFAULT_FX_RATE;

const SAMPLE_HAUL: HaulEntry[] = [
  { id: "biore-uv-aqua-rich", name: "Kao Biore — Biore UV Aqua Rich (2-Pack)", category: "jbeauty", jpYen: 1950, usUsd: 30, quantity: 1 },
  { id: "pilot-iroshizuku-50ml", name: "Pilot — Iroshizuku Ink (50ml)", category: "stationery", jpYen: 2000, usUsd: 28, quantity: 1 },
  { id: "ishiya-shiroi-koibito", name: "Ishiya — Shiroi Koibito (24pc)", category: "snacks", jpYen: 2160, usUsd: 42, quantity: 1 },
  { id: "marna-shupatto-bag", name: "Marna — Shupatto Tote (L)", category: "bags_travel", jpYen: 2980, usUsd: 38, quantity: 1 },
];

const state: AppState = {
  tab: EFFECTIVE_INITIAL_TAB,
  category: EFFECTIVE_INITIAL_CATEGORY,
  search: initialUrlState.search,
  exclusivesOnly: initialUrlState.exclusivesOnly,
  sortBy: resolveInitialSort(initialUrlState.sortBy),
  fxYenPerUsd: initialRate,
  fxQuote: initialCachedFx ?? {
    rate: DEFAULT_FX_RATE,
    source: "fallback",
    updatedAt: null,
  },
  fxOpen: false,
  fxJpInput: "3000",
  fxUsConvertInput: formatUsdInput(jpyToUsd(3000, initialRate)),
  fxUsCompareInput: "",
  fxActiveItem: null,
  haul: SAMPLE_HAUL.map((e) => ({ ...e })),
  guestName: "",
  checkIn: addDaysIso(todayIso, 14),
  checkOut: addDaysIso(todayIso, 21),
  orderDate: addDaysIso(todayIso, 12),
  reservationNumber: "",
};

function getFilteredItems(): CatalogItem[] {
  const q = state.search.trim().toLowerCase();
  const filtered = CATALOG_ITEMS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.exclusivesOnly && !item.japanExclusive) return false;
    if (q) {
      const hay =
        `${item.name} ${item.brand} ${item.whyWorthIt} ${item.spreadLabel} ${item.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sortBy === "biggest_usd_saved") {
    return [...filtered].sort((a, b) => {
      const diffA = quickCompareJpVsUs(a.typicalJpYen, a.typicalUsUsd, state.fxYenPerUsd).diffUsd;
      const diffB = quickCompareJpVsUs(b.typicalJpYen, b.typicalUsUsd, state.fxYenPerUsd).diffUsd;
      return diffB - diffA;
    });
  }
  if (state.sortBy === "biggest_pct") {
    return [...filtered].sort((a, b) => {
      const pctA = quickCompareJpVsUs(a.typicalJpYen, a.typicalUsUsd, state.fxYenPerUsd).pctDiff;
      const pctB = quickCompareJpVsUs(b.typicalJpYen, b.typicalUsUsd, state.fxYenPerUsd).pctDiff;
      return pctB - pctA;
    });
  }
  if (state.sortBy === "lowest_jp") {
    return [...filtered].sort((a, b) => a.typicalJpYen - b.typicalJpYen);
  }
  if (state.sortBy === "exclusives_first") {
    return [...filtered].sort((a, b) => Number(b.japanExclusive) - Number(a.japanExclusive));
  }
  return filtered;
}

function getCardBadge(item: CatalogItem): { label: string; cls: string } | null {
  if (item.useInJapan) return { label: "Use In Japan", cls: "badge-trip" };
  if (item.japanExclusive) return { label: "Japan Exclusive", cls: "badge-excl" };
  return null;
}

function addItemToHaul(item: CatalogItem): void {
  const existing = state.haul.find((b) => b.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.haul.push({
      id: item.id,
      name: `${item.brand} — ${item.name}`,
      category: item.category,
      jpYen: item.typicalJpYen,
      usUsd: item.typicalUsUsd,
      quantity: 1,
    });
  }
  renderHaulTracker();
}

function setActiveTab(nextTab: ActiveTab, updateHash = true): void {
  if (state.tab === nextTab && !updateHash) return;
  state.tab = nextTab;
  if (updateHash && typeof window !== "undefined") {
    userNavigatedOrFiltered = true;
    syncUrlState();
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }
  syncTabVisibility();
}

function syncTabVisibility(): void {
  document.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((btn) => {
    const active = btn.dataset.tab === state.tab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll<HTMLElement>("[data-view]").forEach((sec) => {
    sec.hidden = sec.dataset.view !== state.tab;
  });
}

function setFxRate(newRate: number, source?: FxQuote["source"]): void {
  if (!Number.isFinite(newRate) || newRate < 50 || newRate > 400) return;
  state.fxYenPerUsd = newRate;
  if (source) {
    state.fxQuote = {
      rate: newRate,
      source,
      updatedAt: source === "fallback" ? null : state.fxQuote.updatedAt,
    };
  }
  const jpNum = Number(state.fxJpInput);
  if (jpNum > 0) {
    state.fxUsConvertInput = formatUsdInput(jpyToUsd(jpNum, state.fxYenPerUsd));
  }
  updateFxToggleLabel();
  updateFxDrawerDynamicParts();
  renderCatalog();
  const calcFxInput = document.getElementById("fx-input") as HTMLInputElement | null;
  if (calcFxInput && document.activeElement !== calcFxInput) {
    calcFxInput.value = formatRateLabel(state.fxYenPerUsd);
  }
  updateHaulSummary();
}

function updateFxToggleLabel(): void {
  const btn = document.getElementById("fx-toggle-btn");
  if (!btn) return;
  btn.classList.toggle("active", state.fxOpen);
  btn.setAttribute("aria-expanded", String(state.fxOpen));
  btn.innerHTML = `<span class="fx-pill-symbol">¥ ⇄ $</span><span class="fx-pill-rate">${esc(formatRateLabel(state.fxYenPerUsd))}</span>`;
}

function renderFxCompareVerdict(): void {
  const host = document.getElementById("fx-compare-verdict");
  if (!host) return;
  const jpNum = Number(state.fxJpInput);
  const usNum = Number(state.fxUsCompareInput);
  if (!(jpNum > 0) || !(usNum > 0)) {
    host.className = "fx-verdict fx-verdict-idle";
    host.textContent = "Enter an Amazon US price above to see the instant difference.";
    return;
  }
  const cmp = quickCompareJpVsUs(jpNum, usNum, state.fxYenPerUsd);
  if (cmp.cheaperOn === "jp") {
    host.className = "fx-verdict fx-verdict-jp";
    host.textContent = `${usd(cmp.diffUsd)} cheaper in Japan (${Math.round(Math.abs(cmp.pctDiff))}% less than US)`;
  } else if (cmp.cheaperOn === "us") {
    host.className = "fx-verdict fx-verdict-us";
    host.textContent = `${usd(Math.abs(cmp.diffUsd))} cheaper on US Prime`;
  } else {
    host.className = "fx-verdict fx-verdict-even";
    host.textContent = `About the same price (${usd(cmp.jpInUsd)} vs ${usd(usNum)})`;
  }
}

function updateFxDrawerDynamicParts(): void {
  const usInput = document.getElementById("fx-usd-input") as HTMLInputElement | null;
  if (usInput && document.activeElement !== usInput) {
    usInput.value = state.fxUsConvertInput;
  }
  const jpInput = document.getElementById("fx-jpy-input") as HTMLInputElement | null;
  if (jpInput && document.activeElement !== jpInput) {
    jpInput.value = state.fxJpInput;
  }
  const cmpInput = document.getElementById("fx-us-compare-input") as HTMLInputElement | null;
  if (cmpInput && document.activeElement !== cmpInput) {
    cmpInput.value = state.fxUsCompareInput;
  }
  const rateInput = document.getElementById("fx-rate-override") as HTMLInputElement | null;
  if (rateInput && document.activeElement !== rateInput) {
    rateInput.value = formatRateLabel(state.fxYenPerUsd);
  }
  const badge = document.getElementById("fx-source-badge");
  if (badge) {
    badge.textContent = formatFxSource(state.fxQuote.source);
    badge.dataset.source = state.fxQuote.source;
  }
  renderFxCompareVerdict();
}

function renderFxDrawerContext(): void {
  const slot = document.getElementById("fx-item-context");
  if (!slot) return;
  const item = state.fxActiveItem;
  if (!item) {
    slot.hidden = true;
    slot.innerHTML = "";
    return;
  }
  const jpUrl = buildAmazonJpUrl(item, { tag: ACTIVE_JP_TAG });
  const usUrl = buildAmazonUsUrl(item, { tag: ACTIVE_US_TAG });
  slot.hidden = false;
  slot.innerHTML = `
    <div class="fx-context-info">
      <small>Checking item</small>
      <strong>${esc(item.brand)} — ${esc(item.name)}</strong>
    </div>
    <div class="fx-context-links">
      <a class="fx-mini-link" href="${esc(jpUrl)}" target="_blank" rel="noopener noreferrer sponsored">Amazon JP ↗</a>
      <a class="fx-mini-link" href="${esc(usUrl)}" target="_blank" rel="noopener noreferrer sponsored">Amazon US ↗</a>
      <button type="button" class="fx-clear-item" id="fx-clear-item" aria-label="Clear item">Clear</button>
    </div>
  `;
  slot.querySelector("#fx-clear-item")?.addEventListener("click", () => {
    state.fxActiveItem = null;
    renderFxDrawerContext();
  });
}

function setFxDrawerOpen(open: boolean, focusInput = false): void {
  state.fxOpen = open;
  const drawer = document.getElementById("fx-drawer");
  if (drawer) drawer.hidden = !open;
  updateFxToggleLabel();
  if (open) {
    renderFxDrawerContext();
    updateFxDrawerDynamicParts();
    if (focusInput) {
      const jpInput = document.getElementById("fx-jpy-input") as HTMLInputElement | null;
      window.setTimeout(() => jpInput?.focus(), 40);
    }
  }
}

function renderSortOptions(): string {
  if (PRICES_ENABLED) {
    return `
      <option value="biggest_usd_saved"${state.sortBy === "biggest_usd_saved" ? " selected" : ""}>Biggest $ saved</option>
      <option value="biggest_pct"${state.sortBy === "biggest_pct" ? " selected" : ""}>Biggest % off</option>
      <option value="lowest_jp"${state.sortBy === "lowest_jp" ? " selected" : ""}>Lowest price</option>
      <option value="featured"${state.sortBy === "featured" ? " selected" : ""}>Featured</option>
    `;
  }
  return `
    <option value="featured"${state.sortBy === "featured" ? " selected" : ""}>Featured</option>
    <option value="exclusives_first"${state.sortBy === "exclusives_first" ? " selected" : ""}>Exclusives first</option>
  `;
}

function renderShell(root: HTMLElement): void {
  const goldboxUrl = buildAmazonJpEventUrl("/gp/goldbox", { tag: ACTIVE_JP_TAG });
  const bestSellersUrl = buildAmazonJpEventUrl("/gp/bestsellers", { tag: ACTIVE_JP_TAG });

  const disclosureText = PRICES_ENABLED
    ? SITE_CONFIG.disclosure
    : "As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Click any item to see live prices on Amazon.";

  root.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#finds" id="brand-link">
          <span class="hanko">円</span>
          <span>${esc(SITE_CONFIG.name)}</span>
        </a>

        <nav class="tab-nav" role="tablist" aria-label="Primary views">
          <button type="button" role="tab" class="tab-btn" data-tab="finds">Finds</button>
          <button type="button" role="tab" class="tab-btn" data-tab="deals">Deals</button>
          <button type="button" role="tab" class="tab-btn" data-tab="tools">Tools</button>
        </nav>

        <button
          type="button"
          id="fx-toggle-btn"
          class="fx-toggle-btn"
          aria-expanded="false"
          aria-controls="fx-drawer"
          title="Quick JPY to USD converter"
        ></button>
      </div>

      <section id="fx-drawer" class="fx-drawer" hidden aria-label="Quick currency converter">
        <div class="fx-drawer-inner">
          <div class="fx-drawer-head">
            <div class="fx-drawer-title">
              <strong>Quick ¥ ⇄ $ Converter</strong>
              <span id="fx-source-badge" class="fx-source-badge" data-source="${state.fxQuote.source}">${esc(formatFxSource(state.fxQuote.source))}</span>
            </div>
            <button type="button" id="fx-close-btn" class="fx-close-btn" aria-label="Close converter">×</button>
          </div>

          <div id="fx-item-context" class="fx-item-context" hidden></div>

          <div class="fx-convert-grid">
            <label class="fx-field">
              <span>Amazon JP (¥)</span>
              <input id="fx-jpy-input" type="number" inputmode="decimal" min="0" step="100" placeholder="3000" value="${esc(state.fxJpInput)}" />
            </label>
            <span class="fx-swap-icon" aria-hidden="true">⇄</span>
            <label class="fx-field">
              <span>In USD ($)</span>
              <input id="fx-usd-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="19.35" value="${esc(state.fxUsConvertInput)}" />
            </label>
          </div>

          <div class="fx-presets" id="fx-presets">
            ${[1500, 3000, 10000, 25000, 50000]
              .map(
                (amt) =>
                  `<button type="button" class="fx-chip" data-fx-preset="${amt}">¥${amt.toLocaleString("en-US")}</button>`,
              )
              .join("")}
          </div>

          <div class="fx-compare-row">
            <label class="fx-compare-field">
              <span>Compare vs. Amazon US ($)</span>
              <input id="fx-us-compare-input" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Optional US price" value="${esc(state.fxUsCompareInput)}" />
            </label>
            <div id="fx-compare-verdict" class="fx-verdict fx-verdict-idle">
              Enter an Amazon US price above to see the instant difference.
            </div>
          </div>

          <div class="fx-drawer-foot">
            <label class="fx-rate-control">
              <span>Rate: ¥</span>
              <input id="fx-rate-override" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${esc(formatRateLabel(state.fxYenPerUsd))}" />
              <span>/ $1</span>
            </label>
            <span class="fx-tip">Tip: Pay in JPY at checkout on a no-FX-fee card.</span>
          </div>
        </div>
      </section>
    </header>

    <main class="container">
      <!-- TAB 1: FINDS -->
      <section data-view="finds" class="view-section">
        <div class="hero-compact">
          <h1>Order Japan favorites straight to your hotel or konbini.</h1>
          <p class="hero-sub">
            Skip crowded souvenir hunting — ¥0 domestic delivery, USD price comparisons, and a live <strong>¥ ⇄ $</strong> converter on your phone.
          </p>
          <p class="disclosure-quiet">${esc(disclosureText)}</p>
        </div>

        <div class="deals-strip">
          <a class="strip-link" href="${esc(goldboxUrl)}" target="_blank" rel="noopener noreferrer sponsored">
            Today's Deals →
          </a>
          <a class="strip-link" href="${esc(bestSellersUrl)}" target="_blank" rel="noopener noreferrer sponsored">
            Best Sellers →
          </a>
          <button type="button" class="strip-link strip-link-muted" id="strip-calendar-btn">
            Sale Calendar
          </button>
        </div>

        <div class="filter-bar">
          <input id="search-input" class="search-input" type="search" value="${esc(state.search)}" placeholder="Search Biore, Fino, Pilot, Green Bell, Ichiran, Seiko..." />
          <select id="sort-select" class="sort-select" aria-label="Sort finds">
            ${renderSortOptions()}
          </select>
          <button type="button" id="exclusives-toggle" class="toggle-pill${state.exclusivesOnly ? " active" : ""}">Exclusives Only</button>
        </div>
        <div id="category-row" class="category-row"></div>
        <div class="catalog-meta">
          <div class="catalog-meta-left">
            <span id="catalog-count"></span>
            ${PERSONAL_MODE ? `<span class="personal-pill">Personal mode (affiliate tags off)</span>` : ""}
          </div>
          <button type="button" id="copy-link-btn" class="copy-link-btn">Copy link</button>
        </div>
        <div id="catalog-grid" class="catalog-grid"></div>
      </section>

      <!-- TAB 2: DEALS -->
      <section data-view="deals" class="view-section" hidden>
        <div class="section-head">
          <div>
            <h2>Deals, Best Sellers &amp; Sale Calendar</h2>
            <p>
              Direct links into official Amazon Japan deal and category hubs. Always check live discounts on Amazon.co.jp.
            </p>
          </div>
        </div>
        <div id="deals-content"></div>
      </section>

      <!-- TAB 3: TOOLS -->
      <section data-view="tools" class="view-section" hidden>
        <div class="section-head">
          <div>
            <h2>In-Japan Delivery &amp; Trip Haul Tools</h2>
            <p>
              Plan your hotel or Lawson/FamilyMart deliveries, track your <strong>$800 US duty-free allowance</strong>, and skip airport tax-free lines when it's not worth it.
            </p>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">In-Japan Haul &amp; $800 Duty-Free Allowance Estimator</h3>
          <p class="tool-sub">
            Shipping to your Japan hotel or konbini is usually ¥0 (orders ≥ ¥3,500 or JP Prime). Plug in live prices to track your suitcase total and savings vs. US retail.
          </p>
          <div class="calc-layout">
            <div class="panel" id="calc-left"></div>
            <div class="panel" id="calc-right"></div>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Hotel Delivery Label &amp; Konbini Hold Checker</h3>
          <p class="tool-sub">
            Copy a bilingual note for your hotel front desk, or time your Lawson/FamilyMart/Amazon Locker pickup inside the 3–4 day hold window.
          </p>
          <div class="guide-grid">
            <div class="panel" id="hotel-helper"></div>
            <div class="panel" id="konbini-helper"></div>
          </div>
        </div>

        <div class="tool-block">
          <h3 class="tool-title">Nov 2026 Japan Tax-Free vs. Amazon JP Cheat Sheet</h3>
          <div class="checklist">
            <div class="check-card">
              <strong>1. Nov 2026 Airport Refund Rule</strong>
              <p>Stores now charge full tax upfront (10% general / 8% food). Claiming the refund requires airport customs kiosks before bag drop — minus ~1.5–2% handling fees.</p>
            </div>
            <div class="check-card">
              <strong>2. Using It in Japan? Not Tax-Free</strong>
              <p>Sunscreen, skincare, umbrellas, totes, and mugs opened during your trip don't qualify for tax-free anyway — order them on Amazon JP guilt-free.</p>
            </div>
            <div class="check-card">
              <strong>3. Under ¥5,000 Per Store?</strong>
              <p>Single drugstore, pen, and snack buys miss the ¥5,000 store minimum. Amazon JP delivers free over ¥3,500 (or JP Prime trial) straight to your hotel.</p>
            </div>
            <div class="check-card">
              <strong>4. Always Pay in JPY</strong>
              <p>Decline Amazon Currency Converter at checkout and charge in JPY on a no-foreign-transaction-fee card for the sharpest rate.</p>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="container footer">
      <div class="footer-grid">
        <div>
          <strong>${esc(SITE_CONFIG.name)}</strong> — ${esc(SITE_CONFIG.tagline)}
        </div>
        <div>${esc(disclosureText)}</div>
      </div>
    </footer>
  `;

  root.querySelector("#brand-link")?.addEventListener("click", (ev) => {
    ev.preventDefault();
    setActiveTab("finds");
  });

  root.querySelectorAll<HTMLButtonElement>("[data-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveTab(btn.dataset.tab as ActiveTab);
    });
  });

  root.querySelector("#strip-calendar-btn")?.addEventListener("click", () => {
    setActiveTab("deals");
  });

  root.querySelector("#fx-toggle-btn")?.addEventListener("click", () => {
    setFxDrawerOpen(!state.fxOpen, !state.fxOpen);
  });

  root.querySelector("#fx-close-btn")?.addEventListener("click", () => {
    setFxDrawerOpen(false);
  });

  const jpInput = root.querySelector<HTMLInputElement>("#fx-jpy-input")!;
  const usInput = root.querySelector<HTMLInputElement>("#fx-usd-input")!;
  const cmpInput = root.querySelector<HTMLInputElement>("#fx-us-compare-input")!;
  const rateInput = root.querySelector<HTMLInputElement>("#fx-rate-override")!;

  jpInput.addEventListener("input", () => {
    state.fxJpInput = jpInput.value;
    const val = Number(jpInput.value);
    state.fxUsConvertInput = formatUsdInput(jpyToUsd(val, state.fxYenPerUsd));
    usInput.value = state.fxUsConvertInput;
    renderFxCompareVerdict();
  });

  usInput.addEventListener("input", () => {
    state.fxUsConvertInput = usInput.value;
    const val = Number(usInput.value);
    state.fxJpInput = formatJpyInput(usdToJpy(val, state.fxYenPerUsd));
    jpInput.value = state.fxJpInput;
    renderFxCompareVerdict();
  });

  cmpInput.addEventListener("input", () => {
    state.fxUsCompareInput = cmpInput.value;
    renderFxCompareVerdict();
  });

  rateInput.addEventListener("input", () => {
    const val = Number(rateInput.value);
    if (Number.isFinite(val) && val >= 50 && val <= 400) {
      setFxRate(val);
    }
  });

  root.querySelectorAll<HTMLButtonElement>("[data-fx-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const amt = Number(btn.dataset.fxPreset);
      if (!(amt > 0)) return;
      state.fxJpInput = String(amt);
      state.fxUsConvertInput = formatUsdInput(jpyToUsd(amt, state.fxYenPerUsd));
      jpInput.value = state.fxJpInput;
      usInput.value = state.fxUsConvertInput;
      renderFxCompareVerdict();
    });
  });

  const searchInput = root.querySelector<HTMLInputElement>("#search-input")!;
  searchInput.addEventListener("input", () => {
    userNavigatedOrFiltered = true;
    state.search = searchInput.value;
    syncUrlState();
    renderCatalog();
  });

  const sortSelect = root.querySelector<HTMLSelectElement>("#sort-select")!;
  sortSelect.addEventListener("change", () => {
    userNavigatedOrFiltered = true;
    state.sortBy = sortSelect.value as SortMode;
    syncUrlState();
    renderCatalog();
  });

  const exclBtn = root.querySelector<HTMLButtonElement>("#exclusives-toggle")!;
  exclBtn.addEventListener("click", () => {
    userNavigatedOrFiltered = true;
    state.exclusivesOnly = !state.exclusivesOnly;
    exclBtn.classList.toggle("active", state.exclusivesOnly);
    syncUrlState();
    renderCatalog();
  });

  const copyLinkBtn = root.querySelector<HTMLButtonElement>("#copy-link-btn")!;
  copyLinkBtn.addEventListener("click", () => {
    const shareUrl = getCurrentShareUrl();
    void navigator.clipboard?.writeText(shareUrl).catch(() => {});
    copyLinkBtn.textContent = "Copied!";
    copyLinkBtn.classList.add("copied");
    window.setTimeout(() => {
      copyLinkBtn.textContent = "Copy link";
      copyLinkBtn.classList.remove("copied");
    }, 1800);
  });

  window.addEventListener("hashchange", () => {
    const next = parseTabFromHash(window.location.hash);
    setActiveTab(next, false);
  });

  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && state.fxOpen) {
      setFxDrawerOpen(false);
    }
  });

  updateFxToggleLabel();
  renderFxCompareVerdict();
  syncTabVisibility();
}

function renderDealsHub(): void {
  const host = document.getElementById("deals-content")!;
  const featured = DEAL_HUBS.find((h) => h.highlight) ?? DEAL_HUBS[0];
  const gridHubs = DEAL_HUBS.filter((h) => h.id !== featured.id);
  const featuredUrl = buildAmazonJpEventUrl(featured.path, {
    tag: ACTIVE_JP_TAG,
    node: featured.node,
  });

  host.innerHTML = `
    <div class="pointup-banner">
      <div>
        <span class="pointup-tag">Live Every Day</span>
        <h3>${esc(featured.title)}</h3>
        <p>${esc(featured.subtitle)}</p>
      </div>
      <a class="btn btn-primary" href="${esc(featuredUrl)}" target="_blank" rel="noopener noreferrer sponsored">
        ${esc(featured.cta)}
      </a>
    </div>

    <div class="deals-grid">
      ${gridHubs
        .map((hub) => {
          const url = buildAmazonJpEventUrl(hub.path, {
            tag: ACTIVE_JP_TAG,
            node: hub.node,
          });
          return `
            <a class="deal-card" href="${esc(url)}" target="_blank" rel="noopener noreferrer sponsored">
              <strong>${esc(hub.title)}</strong>
              <p>${esc(hub.subtitle)}</p>
              <span class="deal-cta">${esc(hub.cta)}</span>
            </a>
          `;
        })
        .join("")}
    </div>

    <div class="panel calendar-panel">
      <div class="calendar-head">
        <h3>Annual Amazon Japan Sale Calendar</h3>
        <span class="curation-note">Direct official Amazon.co.jp pages — no third-party redirects.</span>
      </div>
      <div class="calendar-grid">
        ${SALE_CALENDAR.map(
          (ev) => `
            <div class="cal-item">
              <span class="cal-window">${esc(ev.window)}</span>
              <strong>${esc(ev.name)}</strong>
              <p>${esc(ev.tip)}</p>
            </div>
          `,
        ).join("")}
      </div>
    </div>
  `;
}

function renderFilters(): void {
  const catRow = document.getElementById("category-row")!;
  const allBtn = `<button type="button" class="cat-btn${state.category === "all" ? " active" : ""}" data-cat="all">All <small>${CATALOG_ITEMS.length}</small></button>`;
  const catBtns = CATEGORIES.map((c) => {
    const count = CATALOG_ITEMS.filter((i) => i.category === c.id).length;
    return `<button type="button" class="cat-btn${state.category === c.id ? " active" : ""}" data-cat="${c.id}">${esc(c.shortLabel)} <small>${count}</small></button>`;
  }).join("");
  catRow.innerHTML = allBtn + catBtns;
  catRow.querySelectorAll<HTMLButtonElement>("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      userNavigatedOrFiltered = true;
      state.category = btn.dataset.cat as CategoryId | "all";
      syncUrlState();
      renderFilters();
      renderCatalog();
    });
  });
}

function renderValueStrip(item: CatalogItem): string {
  const lp = item.livePrice;
  if (lp && (lp.jpYen || lp.usUsd)) {
    const hasBoth = Boolean(lp.jpYen && lp.usUsd);
    const cmp = hasBoth ? quickCompareJpVsUs(lp.jpYen!, lp.usUsd!, state.fxYenPerUsd) : null;
    const pctRounded = cmp ? Math.round(cmp.pctDiff) : 0;
    const showGreen = cmp && cmp.cheaperOn === "jp" && pctRounded >= 5;
    return `
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">Amazon JP</span>
            <strong>${cmp ? `≈ ${usd(cmp.jpInUsd)}` : lp.jpYen ? yen(lp.jpYen) : "—"}</strong>
            <small>${lp.jpYen ? yen(lp.jpYen) : "Live"}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">Amazon US</span>
            <strong>${lp.usUsd ? usd(lp.usUsd) : "—"}</strong>
            <small>${lp.asOf ? esc(lp.asOf) : "Live"}</small>
          </div>
          <div class="${showGreen ? "pct-pill" : "pct-pill pct-pill-muted"}">
            ${
              showGreen && cmp
                ? `<strong>~${pctRounded}% less</strong><small>Save ~${usdWhole(cmp.diffUsd)}</small>`
                : `<strong>${esc(item.priceTier)}</strong><small>${item.japanExclusive ? "JP Excl." : "Compare"}</small>`
            }
          </div>
        </div>
        <div class="price-ref-note">Live Amazon data${lp.asOf ? ` as of ${esc(lp.asOf)}` : ""} · ¥${esc(formatRateLabel(state.fxYenPerUsd))}/$1</div>
      </div>
    `;
  }

  if (PRICES_ENABLED) {
    const cmp = quickCompareJpVsUs(item.typicalJpYen, item.typicalUsUsd, state.fxYenPerUsd);
    const pctRounded = Math.round(cmp.pctDiff);
    const showGreen = cmp.cheaperOn === "jp" && pctRounded >= 5;
    const isLiveRakuten = Boolean(item.rakutenUpdatedAt);
    const jpLabel = isLiveRakuten ? "Rakuten JP" : "In Japan";
    const refNote = isLiveRakuten
      ? `Live Rakuten JP (${esc(item.rakutenUpdatedAt!)}) vs. Ref. US · ¥${esc(formatRateLabel(state.fxYenPerUsd))}/$1`
      : `Ref. JP/US retail (¥${esc(formatRateLabel(state.fxYenPerUsd))}/$1) · Check live price on Amazon`;
    return `
      <div class="price-block">
        <div class="price-compare-box">
          <div class="price-col">
            <span class="price-col-label">${jpLabel}</span>
            <strong>≈ ${usd(cmp.jpInUsd)}</strong>
            <small>${yen(item.typicalJpYen)}</small>
          </div>
          <div class="price-col">
            <span class="price-col-label">US Retail</span>
            <strong>${usd(item.typicalUsUsd)}</strong>
            <small>Ref. US</small>
          </div>
          <div class="${showGreen ? "pct-pill" : "pct-pill pct-pill-muted"}">
            ${
              showGreen
                ? `<strong>~${pctRounded}% less</strong><small>Save ~${usdWhole(cmp.diffUsd)}</small>`
                : `<strong>${esc(item.priceTier)}</strong><small>${item.japanExclusive ? "JP Excl." : "Compare"}</small>`
            }
          </div>
        </div>
        <div class="price-ref-note">${refNote}</div>
      </div>
    `;
  }

  return `
    <div class="spread-box">
      <span class="spread-main">${esc(item.spreadLabel)}</span>
      <span class="tier-text">${esc(item.priceTier)}</span>
    </div>
  `;
}

function renderCatalog(): void {
  const grid = document.getElementById("catalog-grid")!;
  const countEl = document.getElementById("catalog-count")!;
  const items = getFilteredItems();
  countEl.textContent = PRICES_ENABLED
    ? `Showing ${items.length} of ${CATALOG_ITEMS.length} finds`
    : `Showing ${items.length} of ${CATALOG_ITEMS.length} finds · Live prices on Amazon`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state">No matches for your current filters. Clear search or toggle to view all ${CATALOG_ITEMS.length} finds.</div>`;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const cat = CATEGORY_MAP.get(item.category)!;
      const badge = getCardBadge(item);
      const jpUrl = buildAmazonJpUrl(item, { tag: ACTIVE_JP_TAG });
      const usUrl = buildAmazonUsUrl(item, { tag: ACTIVE_US_TAG });
      const hasPhoto = Boolean(item.imageUrl?.trim());

      return `
        <article class="item-card">
          <div class="card-top">
            <span class="item-cat">${esc(cat.shortLabel)}</span>
            ${badge ? `<span class="badge ${badge.cls}">${esc(badge.label)}</span>` : ""}
          </div>
          <div class="item-identity${hasPhoto ? " has-photo" : ""}">
            <div class="item-thumb">${renderItemThumb(item)}</div>
            <div class="item-head">
              <span class="item-brand">${esc(item.brand)}</span>
              <h3 class="item-title">${esc(item.name)}</h3>
            </div>
          </div>
          <p class="item-why">${esc(item.whyWorthIt)}${item.voltageWarning ? ` <em>(${esc(item.voltageWarning)})</em>` : ""}</p>
          ${renderValueStrip(item)}
          <div class="item-actions">
            <a class="btn btn-jp" href="${esc(jpUrl)}" target="_blank" rel="noopener noreferrer sponsored">
              Check Live Price on Amazon JP →
            </a>
            <div class="action-row${item.rakutenUrl ? " action-row-3" : ""}">
              ${item.rakutenUrl ? `<a class="btn btn-quiet btn-rakuten" href="${esc(item.rakutenUrl)}" target="_blank" rel="noopener noreferrer sponsored">Rakuten JP</a>` : ""}
              <a class="btn btn-quiet" href="${esc(usUrl)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
              <button type="button" class="btn btn-quiet btn-fx-check" data-fx-item="${esc(item.id)}">¥ ⇄ $ Check</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll<HTMLButtonElement>("[data-fx-item]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = CATALOG_ITEMS.find((i) => i.id === btn.dataset.fxItem);
      if (!item) return;
      state.fxActiveItem = item;
      if (PRICES_ENABLED) {
        state.fxJpInput = String(item.typicalJpYen);
        state.fxUsConvertInput = formatUsdInput(jpyToUsd(item.typicalJpYen, state.fxYenPerUsd));
        state.fxUsCompareInput = String(item.typicalUsUsd);
      } else {
        state.fxJpInput = "";
        state.fxUsConvertInput = "";
        state.fxUsCompareInput = "";
      }
      setFxDrawerOpen(true, true);
    });
  });
}

function updateHaulSummary(): void {
  const right = document.getElementById("calc-right");
  if (!right) return;
  const result = calculateTripHaul(state.haul, {
    fxYenPerUsd: state.fxYenPerUsd,
    allowanceUsd: MARKETS.jp.usDutyFreeAllowanceUsd,
  });

  const heading =
    result.verdict === "great_haul"
      ? "Great Japan Hotel Haul"
      : result.verdict === "solid_savings"
        ? "Solid In-Japan Savings"
        : result.verdict === "check_us"
          ? "Double-Check Live US Price"
          : "Ready to Track Your Haul";

  right.innerHTML = `
    <div class="verdict-card" data-verdict="${result.verdict}">
      <strong>${heading}</strong>
      <span>${esc(result.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in haul</span><span>${result.itemCount}</span></div>
      <div class="ledger-row"><span>Domestic JP delivery</span><span class="savings-pos">¥0 (≥ ¥3,500)</span></div>
      <div class="ledger-row total"><span>Total in Japan</span><span>${usd(result.subtotalUsd)} (${yen(result.subtotalYen)})</span></div>
      <div class="ledger-row"><span>US retail comparison</span><span>${usd(result.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${result.netSavingsUsd >= 0 ? "savings-pos" : "savings-neg"}">
        <span>Est. Savings vs. US</span>
        <span>${usd(result.netSavingsUsd)} (${result.savingsPct.toFixed(0)}%)</span>
      </div>
      <div class="ledger-row allowance-row ${result.withinAllowance ? "savings-pos" : "allowance-warn"}">
        <span>$${result.allowanceUsd} US Duty-Free Left</span>
        <span>${result.withinAllowance ? usd(result.allowanceRemainingUsd) : `Over by ${usd(Math.abs(result.allowanceRemainingUsd))}`}</span>
      </div>
    </div>
    <p class="calc-footnote">
      Editable planning numbers at ¥${esc(formatRateLabel(state.fxYenPerUsd))}/$1. Always check live prices on Amazon.co.jp before checkout.
    </p>
  `;
}

function renderHaulTracker(): void {
  const left = document.getElementById("calc-left")!;

  left.innerHTML = `
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" inputmode="decimal" min="50" max="400" step="0.5" value="${esc(formatRateLabel(state.fxYenPerUsd))}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="load-sample-btn">Sample 4-Item Haul</button>
        <button type="button" class="btn" id="clear-haul-btn">Clear</button>
      </div>
    </div>

    <div class="quick-add-row">
      <select id="catalog-quick-select" aria-label="Pick item from catalog">
        <option value="">Quick-add from catalog (${CATALOG_ITEMS.length} items)…</option>
        ${CATALOG_ITEMS.map(
          (item) => `<option value="${esc(item.id)}">${esc(item.brand)} — ${esc(item.name)}</option>`,
        ).join("")}
      </select>
      <button type="button" class="btn btn-jp" id="catalog-quick-add-btn">+ Add</button>
    </div>

    <div class="bundle-list" id="bundle-list">
      ${
        state.haul.length === 0
          ? `<div class="empty-state" style="padding:20px;">Your haul list is empty. Quick-add a catalog item above or enter a custom item below.</div>`
          : state.haul
              .map(
                (entry) => `
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${esc(entry.name)}</strong>
                      <small>${esc(CATEGORY_MAP.get(entry.category)?.shortLabel ?? entry.category)}</small>
                    </div>
                    <div class="inline-prices">
                      <label>JP ¥<input class="input-mini" type="number" inputmode="decimal" min="0" step="100" data-jp-id="${esc(entry.id)}" value="${Math.round(entry.jpYen)}" /></label>
                      <label>US $<input class="input-mini" type="number" inputmode="decimal" min="0" step="1" data-us-id="${esc(entry.id)}" value="${entry.usUsd}" /></label>
                    </div>
                    <div class="qty-ctrl">
                      <button type="button" class="qty-btn" data-dec="${esc(entry.id)}">−</button>
                      <span>${entry.quantity}</span>
                      <button type="button" class="qty-btn" data-inc="${esc(entry.id)}">+</button>
                    </div>
                    <button type="button" class="remove-btn" data-rem="${esc(entry.id)}" title="Remove">×</button>
                  </div>
                `,
              )
              .join("")
      }
    </div>
    <form class="custom-form" id="custom-form">
      <input name="name" placeholder="Custom item name" required />
      <select name="category">
        ${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.shortLabel)}</option>`).join("")}
      </select>
      <input name="jpYen" type="number" inputmode="decimal" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" inputmode="decimal" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `;

  updateHaulSummary();

  left.querySelector<HTMLInputElement>("#fx-input")?.addEventListener("input", (ev) => {
    const val = Number((ev.target as HTMLInputElement).value);
    if (Number.isFinite(val) && val >= 50 && val <= 400) {
      setFxRate(val);
    }
  });

  left.querySelector("#catalog-quick-add-btn")?.addEventListener("click", () => {
    const sel = left.querySelector<HTMLSelectElement>("#catalog-quick-select");
    const id = sel?.value;
    if (!id) return;
    const item = CATALOG_ITEMS.find((i) => i.id === id);
    if (item) addItemToHaul(item);
  });

  left.querySelector("#load-sample-btn")?.addEventListener("click", () => {
    state.haul = SAMPLE_HAUL.map((e) => ({ ...e }));
    renderHaulTracker();
  });

  left.querySelector("#clear-haul-btn")?.addEventListener("click", () => {
    state.haul = [];
    renderHaulTracker();
  });

  left.querySelectorAll<HTMLInputElement>("[data-jp-id]").forEach((input) => {
    input.addEventListener("input", () => {
      const target = state.haul.find((b) => b.id === input.dataset.jpId);
      const val = Number(input.value);
      if (target && Number.isFinite(val) && val >= 0) {
        target.jpYen = val;
        updateHaulSummary();
      }
    });
  });

  left.querySelectorAll<HTMLInputElement>("[data-us-id]").forEach((input) => {
    input.addEventListener("input", () => {
      const target = state.haul.find((b) => b.id === input.dataset.usId);
      const val = Number(input.value);
      if (target && Number.isFinite(val) && val >= 0) {
        target.usUsd = val;
        updateHaulSummary();
      }
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = state.haul.find((b) => b.id === btn.dataset.inc);
      if (target) target.quantity += 1;
      renderHaulTracker();
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = state.haul.findIndex((b) => b.id === btn.dataset.dec);
      if (idx >= 0) {
        if (state.haul[idx].quantity <= 1) state.haul.splice(idx, 1);
        else state.haul[idx].quantity -= 1;
      }
      renderHaulTracker();
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-rem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.haul = state.haul.filter((b) => b.id !== btn.dataset.rem);
      renderHaulTracker();
    });
  });

  left.querySelector<HTMLFormElement>("#custom-form")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const form = new FormData(ev.currentTarget as HTMLFormElement);
    const name = String(form.get("name") ?? "").trim();
    const category = String(form.get("category") ?? "jbeauty") as CategoryId;
    const jpYen = Number(form.get("jpYen"));
    const usUsd = Number(form.get("usUsd"));
    if (!name || !(jpYen > 0) || !(usUsd > 0)) return;
    state.haul.push({
      id: `custom-${Date.now()}`,
      name,
      category,
      jpYen,
      usUsd,
      quantity: 1,
    });
    renderHaulTracker();
  });
}

function renderHotelHelper(): void {
  const host = document.getElementById("hotel-helper")!;
  const note = formatHotelDeliveryNote({
    guestName: state.guestName,
    checkIn: state.checkIn,
    reservationNumber: state.reservationNumber,
  });

  host.innerHTML = `
    <h4 class="panel-heading">Hotel Delivery Label Generator</h4>
    <p class="panel-sub">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${esc(state.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${esc(state.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${esc(state.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${esc(note)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" class="copy-status"></span>
  `;

  const updateNote = () => {
    const out = host.querySelector<HTMLTextAreaElement>("#h-note")!;
    out.value = formatHotelDeliveryNote({
      guestName: state.guestName,
      checkIn: state.checkIn,
      reservationNumber: state.reservationNumber,
    });
  };
  host.querySelector<HTMLInputElement>("#h-name")!.addEventListener("input", (e) => {
    state.guestName = (e.target as HTMLInputElement).value;
    updateNote();
  });
  host.querySelector<HTMLInputElement>("#h-res")!.addEventListener("input", (e) => {
    state.reservationNumber = (e.target as HTMLInputElement).value;
    updateNote();
  });
  host.querySelector<HTMLInputElement>("#h-checkin")!.addEventListener("input", (e) => {
    state.checkIn = (e.target as HTMLInputElement).value;
    updateNote();
  });
  host.querySelector("#h-copy")!.addEventListener("click", () => {
    const out = host.querySelector<HTMLTextAreaElement>("#h-note")!;
    out.select();
    void navigator.clipboard?.writeText(out.value).catch(() => {});
    host.querySelector("#h-status")!.textContent = "Copied!";
  });
}

function renderKonbiniHelper(): void {
  const host = document.getElementById("konbini-helper")!;
  const check = evaluateKonbiniWindow(state.checkIn, state.checkOut, state.orderDate);

  host.innerHTML = `
    <h4 class="panel-heading">Konbini / Locker Hold-Window Checker</h4>
    <p class="panel-sub">
      Lawson, FamilyMart, and Amazon Lockers typically hold parcels for only <strong>3–4 days</strong> before returning them. Time your order carefully.
    </p>
    <div class="field-grid">
      <div class="field"><label>Check-in</label><input id="k-in" type="date" value="${esc(state.checkIn)}" /></div>
      <div class="field"><label>Check-out</label><input id="k-out" type="date" value="${esc(state.checkOut)}" /></div>
    </div>
    <div class="field" style="margin-bottom:8px;"><label>Planned Order Date</label><input id="k-order" type="date" value="${esc(state.orderDate)}" /></div>
    <div class="status-box" data-status="${check.status}">
      <strong>${check.status === "safe" ? "Timing looks safe" : check.status === "too_early" ? "Too early — risk of return" : check.status === "too_late" ? "May arrive after check-out" : "Check dates"}</strong>
      <p style="margin:4px 0 6px;">${esc(check.message)}</p>
      <small style="font-family:var(--font-mono);">Recommended order window: ${esc(check.recommendedOrderWindow)}</small>
    </div>
  `;

  const bind = (id: string, key: "checkIn" | "checkOut" | "orderDate") => {
    host.querySelector<HTMLInputElement>(id)!.addEventListener("change", (e) => {
      state[key] = (e.target as HTMLInputElement).value;
      renderKonbiniHelper();
    });
  };
  bind("#k-in", "checkIn");
  bind("#k-out", "checkOut");
  bind("#k-order", "orderDate");
}

function hydrateLiveFx(): void {
  void fetchLiveJpyRate().then((quote) => {
    state.fxQuote = quote;
    setFxRate(quote.rate, quote.source);
  });
}

function bootstrap(): void {
  const root = document.getElementById("app");
  if (!root) throw new Error("Missing #app container.");
  renderShell(root);
  renderDealsHub();
  renderFilters();
  renderCatalog();
  renderHaulTracker();
  renderHotelHelper();
  renderKonbiniHelper();
  hydrateLiveFx();
}

bootstrap();
