import { describe, expect, it } from "vitest";
import { CATALOG_ITEMS, CATEGORIES, CATEGORY_MAP, PRICE_TIER_LABELS } from "../src/data/catalog";

describe("catalog integrity", () => {
  it("contains 32 unique research-validated items", () => {
    expect(CATALOG_ITEMS.length).toBe(32);
    const ids = new Set(CATALOG_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(CATALOG_ITEMS.length);
  });

  it("ensures every item maps to a valid category with non-empty queries and positive metrics", () => {
    expect(CATEGORIES.length).toBeGreaterThanOrEqual(7);
    for (const item of CATALOG_ITEMS) {
      expect(CATEGORY_MAP.has(item.category)).toBe(true);
      expect(item.jpQuery.trim().length).toBeGreaterThan(0);
      expect(item.usQuery.trim().length).toBeGreaterThan(0);
      expect(item.typicalJpYen).toBeGreaterThan(0);
      expect(item.typicalUsUsd).toBeGreaterThan(0);
      expect(item.weightUnits).toBeGreaterThan(0);
      expect(item.savingsBand.trim().length).toBeGreaterThan(0);
    }
  });

  it("uses pre-API compliant relative priceTier and qualitative spreadLabel with no currency symbols", () => {
    for (const item of CATALOG_ITEMS) {
      expect(Object.keys(PRICE_TIER_LABELS)).toContain(item.priceTier);
      expect(item.spreadLabel.trim().length).toBeGreaterThan(0);
      expect(item.spreadLabel).not.toMatch(/[$¥]/);
    }
  });
});
