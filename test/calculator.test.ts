import { describe, expect, it } from "vitest";
import {
  buildAmazonJpUrl,
  buildAmazonUsUrl,
  calculateBundle,
  evaluateKonbiniWindow,
  formatHotelDeliveryNote,
} from "../src/lib/calculator";

describe("affiliate URL builders", () => {
  it("builds Amazon JP search URL with English language, DDP merchant filter, and tag", () => {
    const url = buildAmazonJpUrl(
      { market: "jp", jpQuery: "パイロット 色彩雫 50ml" },
      { tag: "yencart-22", ddpOnly: true },
    );
    const parsed = new URL(url);
    expect(parsed.origin).toBe("https://www.amazon.co.jp");
    expect(parsed.pathname).toBe("/s");
    expect(parsed.searchParams.get("language")).toBe("en_US");
    expect(parsed.searchParams.get("emi")).toBe("AN1VRQENFRJN5");
    expect(parsed.searchParams.get("tag")).toBe("yencart-22");
    expect(parsed.searchParams.get("k")).toBe("パイロット 色彩雫 50ml");
  });

  it("uses /dp/ path when asinJp or asinUs is present", () => {
    const jp = buildAmazonJpUrl(
      { market: "jp", jpQuery: "ignored", asinJp: "B000000001" },
      { tag: "jp-22", ddpOnly: true },
    );
    expect(jp).toContain("/dp/B000000001");
    expect(jp).toContain("tag=jp-22");
    expect(jp).not.toContain("emi=");

    const us = buildAmazonUsUrl(
      { usQuery: "ignored", asinUs: "B000000002" },
      { tag: "us-20" },
    );
    expect(us).toBe("https://www.amazon.com/dp/B000000002?tag=us-20");
  });

  it("builds clean Amazon US search URL with optional tag", () => {
    const url = buildAmazonUsUrl({ usQuery: "Pilot Iroshizuku 50ml" });
    expect(url).toBe("https://www.amazon.com/s?k=Pilot+Iroshizuku+50ml");
  });
});

describe("calculateBundle", () => {
  it("flags a single cheap item shipped to the US as buy_us", () => {
    const res = calculateBundle(
      [
        {
          id: "ink",
          name: "Iroshizuku 50ml",
          category: "stationery",
          jpYen: 1550,
          usUsd: 28,
          weightUnits: 0.9,
          quantity: 1,
        },
      ],
      { mode: "ship_us", fxYenPerUsd: 155 },
    );
    expect(res.subtotalUsd).toBeCloseTo(10, 2);
    expect(res.estimatedShippingUsd).toBeCloseTo(22, 2);
    expect(res.estimatedDutyUsd).toBeCloseTo(1.25, 2);
    expect(res.verdict).toBe("buy_us");
    expect(res.netSavingsUsd).toBeLessThan(0);
  });

  it("amortizes shipping across multi-item bundles and flips verdict to great_deal", () => {
    const res = calculateBundle(
      [
        { id: "pen", name: "Sailor", category: "stationery", jpYen: 13200, usUsd: 216, weightUnits: 0.6, quantity: 1 },
        { id: "uv", name: "Biore 2pk", category: "jbeauty", jpYen: 1950, usUsd: 38, weightUnits: 0.6, quantity: 2 },
        { id: "ink", name: "Ink", category: "stationery", jpYen: 1550, usUsd: 28, weightUnits: 0.9, quantity: 2 },
      ],
      { mode: "ship_us", fxYenPerUsd: 155 },
    );
    expect(res.itemCount).toBe(5);
    expect(res.shippingPerItemUsd).toBeLessThan(res.estimatedShippingUsd);
    expect(res.verdict).toBe("great_deal");
    expect(res.netSavingsUsd).toBeGreaterThan(100);
  });

  it("applies 0% duty on books even in ship_us mode", () => {
    const res = calculateBundle(
      [{ id: "book", name: "Artbook", category: "books", jpYen: 3100, usUsd: 40, weightUnits: 1.0, quantity: 1 }],
      { mode: "ship_us", fxYenPerUsd: 155 },
    );
    expect(res.estimatedDutyUsd).toBe(0);
  });

  it("sets shipping and duty to $0 in in_japan mode", () => {
    const res = calculateBundle(
      [{ id: "uv", name: "Biore", category: "jbeauty", jpYen: 1550, usUsd: 38, weightUnits: 0.6, quantity: 1 }],
      { mode: "in_japan", fxYenPerUsd: 155 },
    );
    expect(res.estimatedShippingUsd).toBe(0);
    expect(res.estimatedDutyUsd).toBe(0);
    expect(res.totalLandedUsd).toBeCloseTo(10, 2);
    expect(res.verdict).toBe("great_deal");
  });
});

describe("hotel & konbini helpers", () => {
  it("flags too-early konbini orders", () => {
    const res = evaluateKonbiniWindow("2026-12-20", "2026-12-26", "2026-12-10");
    expect(res.status).toBe("too_early");
  });

  it("approves orders timed 1-2 days before arrival", () => {
    const res = evaluateKonbiniWindow("2026-12-20", "2026-12-26", "2026-12-19");
    expect(res.status).toBe("safe");
  });

  it("flags orders arriving after check-out", () => {
    const res = evaluateKonbiniWindow("2026-12-20", "2026-12-22", "2026-12-22");
    expect(res.status).toBe("too_late");
  });

  it("formats bilingual hotel front-desk note", () => {
    const note = formatHotelDeliveryNote({
      guestName: "Alex Rivera",
      checkIn: "2026-12-20",
      reservationNumber: "HTL-9912",
    });
    expect(note).toContain("Alex Rivera");
    expect(note).toContain("2026-12-20");
    expect(note).toContain("HTL-9912");
    expect(note).toContain("Amazon.co.jp");
  });
});
