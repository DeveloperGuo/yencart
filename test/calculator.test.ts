import { describe, expect, it } from "vitest";
import {
  DEAL_HUBS,
  SALE_CALENDAR,
  buildAmazonJpEventUrl,
  buildAmazonJpUrl,
  buildAmazonUsUrl,
  calculateTripHaul,
  evaluateKonbiniWindow,
  formatHotelDeliveryNote,
} from "../src/lib/calculator";

describe("affiliate URL builders", () => {
  it("builds Amazon JP search URL with English language and tag without forced emi filter", () => {
    const url = buildAmazonJpUrl(
      { market: "jp", jpQuery: "パイロット 色彩雫 50ml" },
      { tag: "yencart-22" },
    );
    const parsed = new URL(url);
    expect(parsed.origin).toBe("https://www.amazon.co.jp");
    expect(parsed.pathname).toBe("/s");
    expect(parsed.searchParams.get("language")).toBe("en_US");
    expect(parsed.searchParams.get("emi")).toBeNull();
    expect(parsed.searchParams.get("tag")).toBe("yencart-22");
    expect(parsed.searchParams.get("k")).toBe("パイロット 色彩雫 50ml");
  });

  it("uses /dp/ path when asinJp or asinUs is present", () => {
    const jp = buildAmazonJpUrl(
      { market: "jp", jpQuery: "ignored", asinJp: "B000000001" },
      { tag: "jp-22" },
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

  it("builds Amazon JP event and category hub URLs with English param, node, and tag", () => {
    const goldbox = buildAmazonJpEventUrl("/gp/goldbox", { tag: "yencart-22" });
    const parsedGoldbox = new URL(goldbox);
    expect(parsedGoldbox.origin).toBe("https://www.amazon.co.jp");
    expect(parsedGoldbox.pathname).toBe("/gp/goldbox");
    expect(parsedGoldbox.searchParams.get("language")).toBe("en_US");
    expect(parsedGoldbox.searchParams.get("tag")).toBe("yencart-22");

    const smile = buildAmazonJpEventUrl("/events/smilesale");
    expect(smile).toBe("https://www.amazon.co.jp/events/smilesale?language=en_US");

    const amazonPoints = buildAmazonJpEventUrl("/amazonpoints", { tag: "yencart-22" });
    expect(amazonPoints).toBe("https://www.amazon.co.jp/amazonpoints?language=en_US&tag=yencart-22");

    const beautyBest = buildAmazonJpEventUrl("/gp/bestsellers/beauty", { tag: "yencart-22" });
    expect(beautyBest).toBe("https://www.amazon.co.jp/gp/bestsellers/beauty?language=en_US&tag=yencart-22");

    const cat = buildAmazonJpEventUrl("/b", { node: "57239051", tag: "yencart-22" });
    const parsedCat = new URL(cat);
    expect(parsedCat.pathname).toBe("/b");
    expect(parsedCat.searchParams.get("node")).toBe("57239051");
    expect(parsedCat.searchParams.get("language")).toBe("en_US");
    expect(parsedCat.searchParams.get("tag")).toBe("yencart-22");

    expect(DEAL_HUBS.length).toBe(7);
    expect(DEAL_HUBS.some((h) => h.path === "/lm/events/campaign")).toBe(false);
    expect(DEAL_HUBS.some((h) => h.node === "3833951")).toBe(false);
    expect(SALE_CALENDAR.length).toBe(6);
  });
});

describe("calculateTripHaul", () => {
  it("returns empty state cleanly when no items are added", () => {
    const res = calculateTripHaul([]);
    expect(res.verdict).toBe("empty");
    expect(res.allowanceRemainingUsd).toBe(800);
    expect(res.withinAllowance).toBe(true);
  });

  it("calculates savings and remaining $800 duty-free allowance accurately", () => {
    const res = calculateTripHaul(
      [
        { id: "uv", name: "Biore UV", category: "jbeauty", jpYen: 1550, usUsd: 30, quantity: 2 },
        { id: "ink", name: "Iroshizuku", category: "stationery", jpYen: 2000, usUsd: 28, quantity: 1 },
      ],
      { fxYenPerUsd: 155, allowanceUsd: 800 },
    );
    expect(res.itemCount).toBe(3);
    expect(res.subtotalYen).toBe(5100);
    expect(res.subtotalUsd).toBeCloseTo(32.9, 2);
    expect(res.usComparisonUsd).toBe(88);
    expect(res.netSavingsUsd).toBeCloseTo(55.1, 2);
    expect(res.withinAllowance).toBe(true);
    expect(res.allowanceRemainingUsd).toBeCloseTo(767.1, 2);
    expect(res.verdict).toBe("great_haul");
  });

  it("flags hauls exceeding the $800 US duty-free allowance", () => {
    const res = calculateTripHaul(
      [{ id: "watch", name: "Seiko", category: "watches", jpYen: 139500, usUsd: 1050, quantity: 1 }],
      { fxYenPerUsd: 155, allowanceUsd: 800 },
    );
    expect(res.subtotalUsd).toBeCloseTo(900, 2);
    expect(res.withinAllowance).toBe(false);
    expect(res.allowanceRemainingUsd).toBeCloseTo(-100, 2);
    expect(res.verdictLabel).toContain("over the $800");
  });

  it("returns check_us when Japan retail meets or exceeds US retail", () => {
    const res = calculateTripHaul(
      [{ id: "item", name: "Test", category: "watches", jpYen: 15500, usUsd: 90, quantity: 1 }],
      { fxYenPerUsd: 155 },
    );
    expect(res.verdict).toBe("check_us");
    expect(res.netSavingsUsd).toBeCloseTo(-10, 2);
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
