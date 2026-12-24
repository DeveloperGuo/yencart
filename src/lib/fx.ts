export const DEFAULT_FX_RATE = 155;
export const FX_CACHE_KEY = "yencart_fx_usd_jpy_v1";
export const FX_TTL_MS = 12 * 60 * 60 * 1000;

export type FxSource = "live" | "cached" | "fallback";

export interface FxQuote {
  rate: number;
  source: FxSource;
  updatedAt: string | null;
}

export interface QuickCompareResult {
  jpInUsd: number;
  diffUsd: number;
  pctDiff: number;
  cheaperOn: "jp" | "us" | "even";
}

interface CachedFxPayload {
  rate: number;
  updatedAt: string;
}

type ReadStorage = Pick<Storage, "getItem">;
type ReadWriteStorage = Pick<Storage, "getItem" | "setItem">;

const MIN_VALID_RATE = 50;
const MAX_VALID_RATE = 400;

function isValidRate(rate: unknown): rate is number {
  return typeof rate === "number" && Number.isFinite(rate) && rate >= MIN_VALID_RATE && rate <= MAX_VALID_RATE;
}

function getDefaultStorage(): ReadWriteStorage | null {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Ignore storage access errors in restricted/private contexts.
  }
  return null;
}

export function jpyToUsd(yen: number, rate: number): number {
  if (!Number.isFinite(yen) || yen <= 0 || !Number.isFinite(rate) || rate <= 0) {
    return 0;
  }
  return yen / rate;
}

export function usdToJpy(usd: number, rate: number): number {
  if (!Number.isFinite(usd) || usd <= 0 || !Number.isFinite(rate) || rate <= 0) {
    return 0;
  }
  return usd * rate;
}

export function quickCompareJpVsUs(
  jpYen: number,
  usUsd: number,
  rate: number,
): QuickCompareResult {
  const jpInUsd = jpyToUsd(jpYen, rate);
  const safeUs = Number.isFinite(usUsd) && usUsd > 0 ? usUsd : 0;
  const diffUsd = safeUs - jpInUsd;
  const pctDiff = safeUs > 0 ? (diffUsd / safeUs) * 100 : 0;

  let cheaperOn: QuickCompareResult["cheaperOn"] = "even";
  if (Math.abs(diffUsd) >= 0.5) {
    cheaperOn = diffUsd > 0 ? "jp" : "us";
  }

  return { jpInUsd, diffUsd, pctDiff, cheaperOn };
}

export function loadCachedFx(
  storage: ReadStorage | null | undefined = getDefaultStorage(),
  nowMs: number = Date.now(),
): FxQuote | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(FX_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedFxPayload> | null;
    if (!parsed || !isValidRate(parsed.rate) || typeof parsed.updatedAt !== "string") {
      return null;
    }
    const updatedMs = Date.parse(parsed.updatedAt);
    if (!Number.isFinite(updatedMs)) return null;
    const ageMs = nowMs - updatedMs;
    if (ageMs < 0 || ageMs >= FX_TTL_MS) return null;

    return {
      rate: parsed.rate,
      source: "cached",
      updatedAt: parsed.updatedAt,
    };
  } catch {
    return null;
  }
}

function saveCachedFx(
  storage: ReadWriteStorage | null | undefined,
  rate: number,
  updatedAt: string,
): void {
  if (!storage) return;
  try {
    const payload: CachedFxPayload = { rate, updatedAt };
    storage.setItem(FX_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota or privacy-mode storage errors.
  }
}

async function fetchRateFromUrl(
  fetchFn: typeof fetch,
  url: string,
): Promise<number | null> {
  try {
    const res = await fetchFn(url, { headers: { Accept: "application/json" } });
    if (!res.ok) return null;
    const json = (await res.json()) as { rates?: { JPY?: unknown } } | null;
    const rate = json?.rates?.JPY;
    return isValidRate(rate) ? rate : null;
  } catch {
    return null;
  }
}

export async function fetchLiveJpyRate(opts: {
  fetchFn?: typeof fetch;
  storage?: ReadWriteStorage | null;
  nowMs?: number;
} = {}): Promise<FxQuote> {
  const storage = opts.storage === undefined ? getDefaultStorage() : opts.storage;
  const nowMs = opts.nowMs ?? Date.now();

  const cached = loadCachedFx(storage, nowMs);
  if (cached) return cached;

  const fetchFn = opts.fetchFn ?? (typeof fetch === "function" ? fetch : undefined);
  if (!fetchFn) {
    return { rate: DEFAULT_FX_RATE, source: "fallback", updatedAt: null };
  }

  const endpoints = [
    "https://open.er-api.com/v6/latest/USD",
    "https://api.frankfurter.app/latest?from=USD&to=JPY",
  ];

  for (const url of endpoints) {
    const rate = await fetchRateFromUrl(fetchFn, url);
    if (rate !== null) {
      const updatedAt = new Date(nowMs).toISOString();
      saveCachedFx(storage, rate, updatedAt);
      return { rate, source: "live", updatedAt };
    }
  }

  return { rate: DEFAULT_FX_RATE, source: "fallback", updatedAt: null };
}
