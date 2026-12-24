import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_FX_RATE,
  FX_CACHE_KEY,
  FX_TTL_MS,
  fetchLiveJpyRate,
  jpyToUsd,
  loadCachedFx,
  quickCompareJpVsUs,
  usdToJpy,
} from "../src/lib/fx";

function createMemoryStorage(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    dump: () => Object.fromEntries(store.entries()),
  };
}

describe("fx math helpers", () => {
  it("converts JPY to USD and USD to JPY accurately", () => {
    expect(jpyToUsd(15500, 155)).toBeCloseTo(100, 5);
    expect(usdToJpy(20, 155)).toBeCloseTo(3100, 5);
  });

  it("handles non-positive and non-finite inputs safely", () => {
    expect(jpyToUsd(0, 155)).toBe(0);
    expect(jpyToUsd(-100, 155)).toBe(0);
    expect(jpyToUsd(1000, 0)).toBe(0);
    expect(jpyToUsd(Number.NaN, 155)).toBe(0);
    expect(usdToJpy(-5, 155)).toBe(0);
    expect(usdToJpy(10, Number.POSITIVE_INFINITY)).toBe(0);
  });

  it("compares JP yen against US USD prices cleanly", () => {
    const jpWin = quickCompareJpVsUs(3100, 40, 155);
    expect(jpWin.jpInUsd).toBeCloseTo(20, 5);
    expect(jpWin.diffUsd).toBeCloseTo(20, 5);
    expect(jpWin.pctDiff).toBeCloseTo(50, 5);
    expect(jpWin.cheaperOn).toBe("jp");

    const usWin = quickCompareJpVsUs(7750, 40, 155);
    expect(usWin.cheaperOn).toBe("us");
    expect(usWin.diffUsd).toBeCloseTo(-10, 5);

    const even = quickCompareJpVsUs(6200, 40.3, 155);
    expect(even.cheaperOn).toBe("even");
  });
});

describe("fx cache and live fetch", () => {
  it("returns fresh cached quote and skips expired or corrupt entries", () => {
    const now = Date.parse("2026-12-23T12:00:00.000Z");
    const freshStorage = createMemoryStorage({
      [FX_CACHE_KEY]: JSON.stringify({
        rate: 152.4,
        updatedAt: new Date(now - 60_000).toISOString(),
      }),
    });
    expect(loadCachedFx(freshStorage, now)).toEqual({
      rate: 152.4,
      source: "cached",
      updatedAt: new Date(now - 60_000).toISOString(),
    });

    const expiredStorage = createMemoryStorage({
      [FX_CACHE_KEY]: JSON.stringify({
        rate: 152.4,
        updatedAt: new Date(now - FX_TTL_MS - 1).toISOString(),
      }),
    });
    expect(loadCachedFx(expiredStorage, now)).toBeNull();

    const corruptStorage = createMemoryStorage({ [FX_CACHE_KEY]: "{bad-json" });
    expect(loadCachedFx(corruptStorage, now)).toBeNull();
  });

  it("uses primary endpoint and writes cache", async () => {
    const now = Date.parse("2026-12-23T12:00:00.000Z");
    const storage = createMemoryStorage();
    const fetchFn = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ rates: { JPY: 153.25 } }),
    }) as unknown as typeof fetch;

    const quote = await fetchLiveJpyRate({ fetchFn, storage, nowMs: now });
    expect(quote).toEqual({
      rate: 153.25,
      source: "live",
      updatedAt: new Date(now).toISOString(),
    });
    expect(fetchFn).toHaveBeenCalledTimes(1);
    expect(loadCachedFx(storage, now)?.rate).toBe(153.25);
  });

  it("falls back to frankfurter when primary fails", async () => {
    const now = Date.parse("2026-12-23T12:00:00.000Z");
    const storage = createMemoryStorage();
    const fetchFn = vi
      .fn()
      .mockRejectedValueOnce(new Error("primary down"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ rates: { JPY: 154.1 } }),
      }) as unknown as typeof fetch;

    const quote = await fetchLiveJpyRate({ fetchFn, storage, nowMs: now });
    expect(quote.source).toBe("live");
    expect(quote.rate).toBe(154.1);
    expect(fetchFn).toHaveBeenCalledTimes(2);
  });

  it("falls back to DEFAULT_FX_RATE when all endpoints fail", async () => {
    const storage = createMemoryStorage();
    const fetchFn = vi.fn().mockRejectedValue(new Error("offline")) as unknown as typeof fetch;

    const quote = await fetchLiveJpyRate({ fetchFn, storage });
    expect(quote).toEqual({
      rate: DEFAULT_FX_RATE,
      source: "fallback",
      updatedAt: null,
    });
  });
});
