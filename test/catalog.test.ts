import { describe, expect, it } from "vitest";
import { CATALOG_ITEMS, CATEGORIES, CATEGORY_MAP, PRICE_TIER_LABELS } from "../src/data/catalog";

describe("catalog integrity", () => {
  it("contains 42 unique items evenly balanced across 6 traveler categories", () => {
    expect(CATEGORIES.length).toBe(6);
    expect(CATALOG_ITEMS.length).toBe(42);
    const ids = new Set(CATALOG_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(CATALOG_ITEMS.length);

    for (const cat of CATEGORIES) {
      const count = CATALOG_ITEMS.filter((i) => i.category === cat.id).length;
      expect(count).toBe(7);
    }
  });

  it("ensures every item has valid queries, positive metrics, and a thumbnail visual spec", () => {
    for (const item of CATALOG_ITEMS) {
      expect(CATEGORY_MAP.has(item.category)).toBe(true);
      expect(item.jpQuery.trim().length).toBeGreaterThan(0);
      expect(item.usQuery.trim().length).toBeGreaterThan(0);
      expect(item.typicalJpYen).toBeGreaterThan(0);
      expect(item.typicalUsUsd).toBeGreaterThan(0);
      expect(item.savingsBand.trim().length).toBeGreaterThan(0);
      expect(typeof item.useInJapan).toBe("boolean");
      expect(item.visual.kind.length).toBeGreaterThan(0);
      expect(item.visual.bg).toMatch(/^#/);
      expect(item.visual.primary).toMatch(/^#/);
      expect(item.visual.accent).toMatch(/^#/);
    }
  });

  it("keeps degraded-mode priceTier and qualitative spreadLabel free of currency symbols", () => {
    for (const item of CATALOG_ITEMS) {
      expect(Object.keys(PRICE_TIER_LABELS)).toContain(item.priceTier);
      expect(item.spreadLabel.trim().length).toBeGreaterThan(0);
      expect(item.spreadLabel).not.toMatch(/[$¥]/);
    }
  });
});
