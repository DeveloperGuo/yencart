import "./styles.css";
import { MARKETS, type CategoryId } from "./config/markets";
import { SITE_CONFIG } from "./config/site";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  CATEGORY_MAP,
  PRICE_TIER_LABELS,
  type CatalogItem,
} from "./data/catalog";
import {
  DEAL_HUBS,
  SALE_CALENDAR,
  buildAmazonJpEventUrl,
  buildAmazonJpUrl,
  buildAmazonUsUrl,
  calculateBundle,
  evaluateKonbiniWindow,
  formatHotelDeliveryNote,
  type BundleEntry,
  type BuyerMode,
} from "./lib/calculator";

interface AppState {
  mode: BuyerMode;
  category: CategoryId | "all";
  search: string;
  exclusivesOnly: boolean;
  zeroDutyOnly: boolean;
  ddpOnly: boolean;
  hotelBestOnly: boolean;
  fxYenPerUsd: number;
  bundle: BundleEntry[];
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

const todayIso = new Date().toISOString().slice(0, 10);

const SAMPLE_SINGLE_ITEM: BundleEntry = {
  id: "pilot-iroshizuku-50ml",
  name: "Sample Filler Bottle (Stationery)",
  category: "stationery",
  jpYen: 1550,
  usUsd: 28,
  weightUnits: 0.9,
  quantity: 1,
};

const state: AppState = {
  mode: "ship_us",
  category: "all",
  search: "",
  exclusivesOnly: false,
  zeroDutyOnly: false,
  ddpOnly: false,
  hotelBestOnly: false,
  fxYenPerUsd: MARKETS.jp.defaultFxToUsd,
  bundle: [{ ...SAMPLE_SINGLE_ITEM }],
  guestName: "",
  checkIn: addDaysIso(todayIso, 14),
  checkOut: addDaysIso(todayIso, 21),
  orderDate: addDaysIso(todayIso, 12),
  reservationNumber: "",
};

function usd(n: number): string {
  const sign = n < 0 ? "-" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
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

function getFilteredItems(): CatalogItem[] {
  const q = state.search.trim().toLowerCase();
  return CATALOG_ITEMS.filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (state.exclusivesOnly && !item.japanExclusive) return false;
    if (state.zeroDutyOnly && MARKETS.jp.categoryDutyRates[item.category] !== 0) return false;
    if (state.ddpOnly && !item.amazonGlobalDdp) return false;
    if (state.hotelBestOnly && !item.hotelKonbiniBest) return false;
    if (q) {
      const hay = `${item.name} ${item.brand} ${item.whyWorthIt} ${item.spreadLabel} ${item.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function addItemToBundle(item: CatalogItem): void {
  const existing = state.bundle.find((b) => b.id === item.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.bundle.push({
      id: item.id,
      name: `${item.brand} — ${item.name}`,
      category: item.category,
      jpYen: item.typicalJpYen,
      usUsd: item.typicalUsUsd,
      weightUnits: item.weightUnits,
      quantity: 1,
    });
  }
  renderCatalog();
  renderCalculator();
  renderDock();
}

function renderShell(root: HTMLElement): void {
  root.innerHTML = `
    <div class="disclosure-strip">${esc(SITE_CONFIG.disclosure)}</div>
    <header class="topbar">
      <div class="topbar-inner">
        <a class="brand" href="#top">
          <span class="hanko">円</span>
          <span>${esc(SITE_CONFIG.name)}</span>
        </a>
        <nav class="nav-links">
          <a href="#deals">Deals &amp; Sales</a>
          <a href="#catalog">Catalog (${CATALOG_ITEMS.length})</a>
          <a href="#calculator">DDP Calculator</a>
          <a href="#pickup-guide">Hotel &amp; Konbini Guide</a>
        </nav>
        <span class="market-chip">JP → US · Multi-Market Ready</span>
      </div>
    </header>

    <main id="top" class="container">
      <section class="hero">
        <div class="hero-eyebrow">100% Amazon Associates Safe · No Scraped Prices · Post-De-Minimis Ready</div>
        <div class="hero-grid">
          <div>
            <h1>Japan exclusives worth buying on Amazon.co.jp — and when to buy US Prime instead.</h1>
            <p class="hero-sub">
              Discover curated domestic-market picks across stationery, J-Beauty, JDM watches, knives, and travel gear.
              Shop official Amazon JP sale events, plug live checkout prices into the landed-cost calculator, or switch to In-Japan mode for ¥0 hotel &amp; konbini pickup.
            </p>
          </div>
          <div class="mode-panel">
            <div class="mode-label">Buyer Mode</div>
            <div class="mode-switch" id="mode-switch"></div>
            <p class="mode-caption" id="mode-caption"></p>
          </div>
        </div>
      </section>

      <section id="deals" class="section">
        <div class="section-head">
          <div>
            <h2>Deals, Time Sales &amp; Point-Up Hub</h2>
            <p>
              Direct links into official Amazon Japan sale pages (no third-party redirect sites). Always check live discounts directly on Amazon.co.jp.
            </p>
          </div>
          <span class="market-chip">Direct Amazon.co.jp Links</span>
        </div>
        <div id="deals-content"></div>
      </section>

      <section id="catalog" class="section">
        <div class="section-head">
          <div>
            <h2>Curated High-Spread Finds</h2>
            <p>
              Cards show relative tier (<code>$–$$$$</code>) and qualitative spread only. Click <strong>Check Live Price</strong> for exact real-time pricing and AmazonGlobal eligibility.
            </p>
          </div>
          <div id="catalog-count" class="market-chip"></div>
        </div>

        <div class="filter-bar">
          <input id="search-input" class="search-input" type="search" placeholder="Search Pilot, Biore, Seiko, Tojiro, matcha, 0% duty..." />
          <div id="toggle-pills" class="toggle-pills"></div>
        </div>
        <div id="category-row" class="category-row"></div>
        <div id="catalog-grid" class="catalog-grid"></div>
      </section>

      <section id="calculator" class="section">
        <div class="section-head">
          <div>
            <h2>Bundle &amp; DDP Tariff Break-Even Calculator</h2>
            <p>
              Plug in the live <strong>JP ¥</strong> and <strong>US $</strong> prices you see on Amazon. Single low-ticket items lose money to international shipping — stack 3–5 lightweight fillers to see the net savings flip green.
            </p>
          </div>
        </div>
        <div class="calc-layout">
          <div class="panel" id="calc-left"></div>
          <div class="panel" id="calc-right"></div>
        </div>
      </section>

      <section id="pickup-guide" class="section">
        <div class="section-head">
          <div>
            <h2>Visiting Japan? Hotel &amp; Konbini Locker Guide</h2>
            <p>
              Skip suitcase-hunting at Don Quijote. Ship domestic-only matcha, snacks, skincare, and luggage straight to your hotel or a Lawson/FamilyMart locker for ¥0 shipping.
            </p>
          </div>
        </div>
        <div class="guide-grid">
          <div class="panel" id="hotel-helper"></div>
          <div class="panel" id="konbini-helper"></div>
        </div>
        <div class="checklist">
          <div class="check-card">
            <strong>1. Switch to English</strong>
            <p>Every Amazon JP link here adds <code>language=en_US</code>, or toggle English inside the Amazon Shopping app region menu.</p>
          </div>
          <div class="check-card">
            <strong>2. Always Pay in JPY</strong>
            <p>Skip Amazon Currency Converter at checkout and let a no-foreign-transaction-fee card convert yen at a sharper rate.</p>
          </div>
          <div class="check-card">
            <strong>3. DDP Filter for US Shipping</strong>
            <p>In Ship-to-US mode, links filter to <em>Ships from &amp; sold by Amazon.co.jp</em> so import fees are prepaid with zero surprise courier bills.</p>
          </div>
          <div class="check-card">
            <strong>4. Check Your Pickup Barcode</strong>
            <p>Konbini pickup barcodes live in your Amazon JP app inbox / shipment email. Clerks scan it and hand you the box in 10 seconds.</p>
          </div>
        </div>
      </section>
    </main>

    <footer class="container footer">
      <div class="footer-grid">
        <div>
          <strong>${esc(SITE_CONFIG.name)}</strong> — ${esc(SITE_CONFIG.tagline)}<br />
          ${esc(SITE_CONFIG.disclosure)}
        </div>
        <div>
          Architecture supports future storefronts (<code>DE</code>, <code>UK</code>) via <code>src/config/markets.ts</code>.<br />
          Zero external tracking · Zero scraped prices · Zero third-party cookie redirects.
        </div>
      </div>
    </footer>

    <a href="#calculator" id="bundle-dock" class="bundle-dock"></a>
  `;

  const searchInput = root.querySelector<HTMLInputElement>("#search-input")!;
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    renderCatalog();
  });
}

function renderModeSwitch(): void {
  const sw = document.getElementById("mode-switch")!;
  const caption = document.getElementById("mode-caption")!;
  sw.innerHTML = `
    <button type="button" class="mode-btn${state.mode === "ship_us" ? " active" : ""}" data-mode="ship_us">
      Ship to US (DDP)
      <span>DHL box + est. US duty</span>
    </button>
    <button type="button" class="mode-btn${state.mode === "in_japan" ? " active" : ""}" data-mode="in_japan">
      In Japan Now
      <span>¥0 hotel / konbini pickup</span>
    </button>
  `;
  caption.textContent =
    state.mode === "ship_us"
      ? "Amazon JP links apply the direct Amazon.co.jp merchant filter (DDP) where eligible to avoid surprise courier fees."
      : "Shipping & US duties set to $0. All domestic-only exclusives (luggage, matcha, snacks) unlocked for local pickup.";

  sw.querySelectorAll<HTMLButtonElement>("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.mode as BuyerMode;
      renderModeSwitch();
      renderCatalog();
      renderCalculator();
      renderDock();
    });
  });
}

function renderDealsHub(): void {
  const host = document.getElementById("deals-content")!;
  const pointUp = DEAL_HUBS.find((h) => h.id === "pointup")!;
  const gridHubs = DEAL_HUBS.filter((h) => h.id !== "pointup");
  const pointUpUrl = buildAmazonJpEventUrl(pointUp.path, { tag: SITE_CONFIG.jpTag });

  host.innerHTML = `
    <div class="pointup-banner">
      <div>
        <span class="pointup-tag">Pro Tip Before Checkout</span>
        <h3>${esc(pointUp.title)}</h3>
        <p>${esc(pointUp.subtitle)}</p>
      </div>
      <a class="btn btn-primary" href="${esc(pointUpUrl)}" target="_blank" rel="noopener noreferrer sponsored">
        ${esc(pointUp.cta)}
      </a>
    </div>

    <div class="deals-grid">
      ${gridHubs
        .map((hub) => {
          const url = buildAmazonJpEventUrl(hub.path, {
            tag: SITE_CONFIG.jpTag,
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
        <span class="curation-note">Every item vetted internally for genuine domestic reviews and real JP spreads — zero third-party redirect links.</span>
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
  const toggles = document.getElementById("toggle-pills")!;
  const toggleDefs: Array<{ key: "exclusivesOnly" | "zeroDutyOnly" | "ddpOnly" | "hotelBestOnly"; label: string }> = [
    { key: "exclusivesOnly", label: "Japan Exclusives" },
    { key: "zeroDutyOnly", label: "0% US Duty" },
    { key: "ddpOnly", label: "AmazonGlobal DDP" },
    { key: "hotelBestOnly", label: "Hotel/Konbini OK" },
  ];
  toggles.innerHTML = toggleDefs
    .map(
      (t) =>
        `<button type="button" class="toggle-pill${state[t.key] ? " active" : ""}" data-toggle="${t.key}">${t.label}</button>`,
    )
    .join("");
  toggles.querySelectorAll<HTMLButtonElement>("[data-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.toggle as typeof toggleDefs[number]["key"];
      state[k] = !state[k];
      renderFilters();
      renderCatalog();
    });
  });

  const catRow = document.getElementById("category-row")!;
  const allBtn = `<button type="button" class="cat-btn${state.category === "all" ? " active" : ""}" data-cat="all">All <small>${CATALOG_ITEMS.length}</small></button>`;
  const catBtns = CATEGORIES.map((c) => {
    const count = CATALOG_ITEMS.filter((i) => i.category === c.id).length;
    return `<button type="button" class="cat-btn${state.category === c.id ? " active" : ""}" data-cat="${c.id}">${c.glyph} ${esc(c.shortLabel)} <small>${count}</small></button>`;
  }).join("");
  catRow.innerHTML = allBtn + catBtns;
  catRow.querySelectorAll<HTMLButtonElement>("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.cat as CategoryId | "all";
      renderFilters();
      renderCatalog();
    });
  });
}

function renderCatalog(): void {
  const grid = document.getElementById("catalog-grid")!;
  const countEl = document.getElementById("catalog-count")!;
  const items = getFilteredItems();
  countEl.textContent = `Showing ${items.length} of ${CATALOG_ITEMS.length}`;

  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state">No matches for your current filters. Clear a toggle or search term to view all ${CATALOG_ITEMS.length} finds.</div>`;
    return;
  }

  grid.innerHTML = items
    .map((item) => {
      const cat = CATEGORY_MAP.get(item.category)!;
      const inBundle = state.bundle.find((b) => b.id === item.id);
      const dutyRate = MARKETS.jp.categoryDutyRates[item.category];
      const jpUrl = buildAmazonJpUrl(item, {
        tag: SITE_CONFIG.jpTag,
        ddpOnly: state.mode === "ship_us" && item.amazonGlobalDdp,
      });
      const usUrl = buildAmazonUsUrl(item, { tag: SITE_CONFIG.usTag });

      const badges: string[] = [];
      if (item.japanExclusive) badges.push(`<span class="badge badge-excl">JP Exclusive</span>`);
      if (item.amazonGlobalDdp) badges.push(`<span class="badge badge-ddp">DDP Eligible</span>`);
      if (dutyRate === 0) badges.push(`<span class="badge badge-duty">0% US Duty</span>`);
      if (!item.amazonGlobalDdp) badges.push(`<span class="badge badge-warn">Best In-Japan</span>`);

      return `
        <article class="item-card">
          <div class="item-top">
            <span class="item-cat">${cat.glyph} ${esc(cat.shortLabel)}</span>
            <span class="item-cat">${item.weightUnits.toFixed(1)} wt</span>
          </div>
          <div>
            <p class="item-brand">${esc(item.brand)}</p>
            <h3 class="item-title">${esc(item.name)}</h3>
          </div>
          <div class="badge-row">${badges.join("")}</div>
          <div class="spread-box">
            <div>
              <span class="spread-main">${esc(item.spreadLabel)}</span>
              <span class="spread-note">Qualitative guide — check live price</span>
            </div>
            <div class="tier-pill">
              <strong>${esc(item.priceTier)}</strong>
              <small>${esc(PRICE_TIER_LABELS[item.priceTier])}</small>
            </div>
          </div>
          <p class="item-why">${esc(item.whyWorthIt)}${item.voltageWarning ? ` <em>(${esc(item.voltageWarning)})</em>` : ""}</p>
          <div class="item-actions">
            <a class="btn btn-jp" href="${esc(jpUrl)}" target="_blank" rel="noopener noreferrer sponsored">
              Check Live Price on Amazon JP →
            </a>
            <div class="action-row">
              <a class="btn" href="${esc(usUrl)}" target="_blank" rel="noopener noreferrer sponsored">Compare US</a>
              <button type="button" class="btn btn-bundle${inBundle ? " added" : ""}" data-add="${esc(item.id)}">
                ${inBundle ? `+ In Calculator (${inBundle.quantity})` : "+ Add to Calculator"}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll<HTMLButtonElement>("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = CATALOG_ITEMS.find((i) => i.id === btn.dataset.add);
      if (item) addItemToBundle(item);
    });
  });
}

function updateCalcSummary(): void {
  const right = document.getElementById("calc-right")!;
  const result = calculateBundle(state.bundle, {
    mode: state.mode,
    fxYenPerUsd: state.fxYenPerUsd,
    marketId: "jp",
  });

  right.innerHTML = `
    <div class="verdict-card" data-verdict="${result.verdict}">
      <strong>${result.verdict === "great_deal" ? "Worth Ordering from Amazon JP" : result.verdict === "modest_savings" ? "Borderline Savings" : result.verdict === "buy_us" ? "Buy on Amazon US Instead" : "Ready to Calculate"}</strong>
      <span>${esc(result.verdictLabel)}</span>
    </div>
    <div class="ledger">
      <div class="ledger-row"><span>Items in cart</span><span>${result.itemCount}</span></div>
      <div class="ledger-row"><span>Amazon JP subtotal</span><span>${yen(result.subtotalYen)} (${usd(result.subtotalUsd)})</span></div>
      <div class="ledger-row"><span>Est. DHL shipping</span><span>${usd(result.estimatedShippingUsd)}</span></div>
      <div class="ledger-row"><span>Shipping per item</span><span>${result.itemCount > 0 ? usd(result.shippingPerItemUsd) : "$0.00"}</span></div>
      <div class="ledger-row"><span>Est. US import duty</span><span>${usd(result.estimatedDutyUsd)}</span></div>
      <div class="ledger-row total"><span>Est. Total Landed</span><span>${usd(result.totalLandedUsd)}</span></div>
      <div class="ledger-row"><span>Amazon US comparison</span><span>${usd(result.usComparisonUsd)}</span></div>
      <div class="ledger-row savings ${result.netSavingsUsd >= 0 ? "savings-pos" : "savings-neg"}">
        <span>Net Est. Savings</span>
        <span>${usd(result.netSavingsUsd)} (${result.savingsPct.toFixed(0)}%)</span>
      </div>
    </div>
    <p style="margin:12px 0 0;font-size:11px;color:var(--ink-muted);">
      All inputs are user-editable hypotheticals for math planning (${state.mode === "in_japan" ? "shipping & duty set to $0 in In-Japan mode" : "0% duty on books, est. ~12.5% on skincare/stationery"}). AmazonGlobal DDP confirms exact checkout fees.
    </p>
  `;
}

function renderCalculator(): void {
  const left = document.getElementById("calc-left")!;

  left.innerHTML = `
    <div class="fx-row">
      <div class="fx-control">
        <label for="fx-input">FX Rate (¥ per $1):</label>
        <input id="fx-input" class="input-sm" type="number" min="50" max="300" step="1" value="${state.fxYenPerUsd}" />
      </div>
      <div class="preset-btns">
        <button type="button" class="btn" id="test-single-btn">Test 1 Item</button>
        <button type="button" class="btn" id="load-sample-btn">Test 4-Item Haul</button>
        <button type="button" class="btn" id="clear-bundle-btn">Clear</button>
      </div>
    </div>
    <div class="bundle-list" id="bundle-list">
      ${
        state.bundle.length === 0
          ? `<div class="empty-state" style="padding:20px;">Your calculator is empty. Click <strong>+ Add to Calculator</strong> on any item above or enter a custom hypothetical below.</div>`
          : state.bundle
              .map(
                (entry) => `
                  <div class="bundle-row">
                    <div class="bundle-name">
                      <strong>${esc(entry.name)}</strong>
                      <small>${esc(CATEGORY_MAP.get(entry.category)?.shortLabel ?? entry.category)} · Est. duty ${(MARKETS.jp.categoryDutyRates[entry.category] * 100).toFixed(1)}%</small>
                    </div>
                    <div class="inline-prices">
                      <label>JP ¥<input class="input-mini" type="number" min="0" step="100" data-jp-id="${esc(entry.id)}" value="${Math.round(entry.jpYen)}" /></label>
                      <label>US $<input class="input-mini" type="number" min="0" step="1" data-us-id="${esc(entry.id)}" value="${entry.usUsd}" /></label>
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
      <input name="jpYen" type="number" min="1" placeholder="Live JP ¥" required />
      <input name="usUsd" type="number" min="1" step="0.01" placeholder="Live US $" required />
      <button type="submit" class="btn btn-jp">+ Add</button>
    </form>
  `;

  updateCalcSummary();

  left.querySelector<HTMLInputElement>("#fx-input")?.addEventListener("change", (ev) => {
    const val = Number((ev.target as HTMLInputElement).value);
    if (Number.isFinite(val) && val > 0) {
      state.fxYenPerUsd = val;
      updateCalcSummary();
      renderDock();
    }
  });

  left.querySelector("#test-single-btn")?.addEventListener("click", () => {
    state.bundle = [{ ...SAMPLE_SINGLE_ITEM }];
    renderCatalog();
    renderCalculator();
    renderDock();
  });

  left.querySelector("#load-sample-btn")?.addEventListener("click", () => {
    state.bundle = [
      { id: "sample-pen", name: "Hypothetical JDM Pen", category: "stationery", jpYen: 13200, usUsd: 215, weightUnits: 0.6, quantity: 1 },
      { id: "sample-uv", name: "Hypothetical UV Skincare (2pk)", category: "jbeauty", jpYen: 2000, usUsd: 38, weightUnits: 0.6, quantity: 1 },
      { id: "sample-ink", name: "Hypothetical Ink Bottle", category: "stationery", jpYen: 1550, usUsd: 28, weightUnits: 0.9, quantity: 1 },
      { id: "sample-book", name: "Hypothetical Artbook (0% Duty)", category: "books", jpYen: 3200, usUsd: 40, weightUnits: 1.2, quantity: 1 },
    ];
    renderCatalog();
    renderCalculator();
    renderDock();
  });

  left.querySelector("#clear-bundle-btn")?.addEventListener("click", () => {
    state.bundle = [];
    renderCatalog();
    renderCalculator();
    renderDock();
  });

  left.querySelectorAll<HTMLInputElement>("[data-jp-id]").forEach((input) => {
    input.addEventListener("input", () => {
      const target = state.bundle.find((b) => b.id === input.dataset.jpId);
      const val = Number(input.value);
      if (target && Number.isFinite(val) && val >= 0) {
        target.jpYen = val;
        updateCalcSummary();
        renderDock();
      }
    });
  });

  left.querySelectorAll<HTMLInputElement>("[data-us-id]").forEach((input) => {
    input.addEventListener("input", () => {
      const target = state.bundle.find((b) => b.id === input.dataset.usId);
      const val = Number(input.value);
      if (target && Number.isFinite(val) && val >= 0) {
        target.usUsd = val;
        updateCalcSummary();
        renderDock();
      }
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = state.bundle.find((b) => b.id === btn.dataset.inc);
      if (target) target.quantity += 1;
      renderCatalog();
      renderCalculator();
      renderDock();
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = state.bundle.findIndex((b) => b.id === btn.dataset.dec);
      if (idx >= 0) {
        if (state.bundle[idx].quantity <= 1) state.bundle.splice(idx, 1);
        else state.bundle[idx].quantity -= 1;
      }
      renderCatalog();
      renderCalculator();
      renderDock();
    });
  });

  left.querySelectorAll<HTMLButtonElement>("[data-rem]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bundle = state.bundle.filter((b) => b.id !== btn.dataset.rem);
      renderCatalog();
      renderCalculator();
      renderDock();
    });
  });

  left.querySelector<HTMLFormElement>("#custom-form")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const form = new FormData(ev.currentTarget as HTMLFormElement);
    const name = String(form.get("name") ?? "").trim();
    const category = String(form.get("category") ?? "stationery") as CategoryId;
    const jpYen = Number(form.get("jpYen"));
    const usUsd = Number(form.get("usUsd"));
    if (!name || !(jpYen > 0) || !(usUsd > 0)) return;
    state.bundle.push({
      id: `custom-${Date.now()}`,
      name,
      category,
      jpYen,
      usUsd,
      weightUnits: 0.8,
      quantity: 1,
    });
    renderCalculator();
    renderDock();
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
    <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:20px;">Hotel Delivery Label Generator</h3>
    <p style="margin:0 0 12px;font-size:13px;color:var(--ink-muted);">
      Major hotels (Hilton, Conrad, Marriott, Hyatt) accept guest boxes when labeled with your check-in date and reservation number.
    </p>
    <div class="field-grid">
      <div class="field"><label>Guest Name (Passport)</label><input id="h-name" value="${esc(state.guestName)}" placeholder="Alex Rivera" /></div>
      <div class="field"><label>Reservation #</label><input id="h-res" value="${esc(state.reservationNumber)}" placeholder="HTL-99123" /></div>
    </div>
    <div class="field" style="margin-bottom:10px;"><label>Check-in Date</label><input id="h-checkin" type="date" value="${esc(state.checkIn)}" /></div>
    <textarea class="note-output" readonly id="h-note">${esc(note)}</textarea>
    <button type="button" class="btn btn-primary" id="h-copy">Copy Bilingual Note</button>
    <span id="h-status" style="margin-left:8px;font-size:12px;color:var(--matcha);font-weight:700;"></span>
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
    <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:20px;">Konbini / Locker Hold-Window Checker</h3>
    <p style="margin:0 0 12px;font-size:13px;color:var(--ink-muted);">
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

function renderDock(): void {
  const dock = document.getElementById("bundle-dock")!;
  const res = calculateBundle(state.bundle, { mode: state.mode, fxYenPerUsd: state.fxYenPerUsd });
  if (res.itemCount === 0) {
    dock.classList.add("hidden");
    return;
  }
  dock.classList.remove("hidden");
  dock.innerHTML = `
    <span>Calc (${res.itemCount})</span>
    <span>${usd(res.totalLandedUsd)}</span>
    <strong>${res.netSavingsUsd >= 0 ? `Save ${usd(res.netSavingsUsd)}` : `${usd(res.netSavingsUsd)} vs US`}</strong>
  `;
}

function bootstrap(): void {
  const root = document.getElementById("app");
  if (!root) throw new Error("Missing #app container.");
  renderShell(root);
  renderModeSwitch();
  renderDealsHub();
  renderFilters();
  renderCatalog();
  renderCalculator();
  renderHotelHelper();
  renderKonbiniHelper();
  renderDock();
}

bootstrap();
