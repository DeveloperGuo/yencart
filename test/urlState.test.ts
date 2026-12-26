import { describe, expect, it } from "vitest";
import { buildShareUrl, parseUrlState } from "../src/lib/urlState";

const CATS = ["jbeauty", "stationery", "kitchen", "bags_travel", "snacks", "watches"] as const;

describe("urlState helpers", () => {
  it("parses valid query params and hashes", () => {
    const parsed = parseUrlState(
      "?cat=jbeauty&q=sunscreen&excl=1&sort=biggest_pct&noprices=1&personal=1",
      "#finds",
      CATS,
    );
    expect(parsed).toEqual({
      tab: "finds",
      category: "jbeauty",
      search: "sunscreen",
      exclusivesOnly: true,
      sortBy: "biggest_pct",
      noPrices: true,
      personal: true,
    });
  });

  it("ignores invalid categories and supports tab via hash or ?tab=", () => {
    expect(parseUrlState("?cat=unknown", "#deals", CATS)).toEqual({
      tab: "deals",
      category: "all",
      search: "",
      exclusivesOnly: false,
      sortBy: undefined,
      noPrices: false,
      personal: false,
    });
    expect(parseUrlState("?tab=tools", "", CATS).tab).toBe("tools");
    expect(parseUrlState("", "#pickup-guide", CATS).tab).toBe("tools");
  });

  it("builds clean share URLs omitting defaults and round-trips", () => {
    const base = "https://developerguo.github.io/yencart/?stale=9#finds";
    const defaultUrl = buildShareUrl(
      base,
      {
        tab: "finds",
        category: "all",
        search: "",
        exclusivesOnly: false,
        sortBy: "biggest_usd_saved",
        noPrices: false,
        personal: false,
      },
      "biggest_usd_saved",
    );
    expect(defaultUrl).toBe("https://developerguo.github.io/yencart/");

    const filteredUrl = buildShareUrl(
      base,
      {
        tab: "finds",
        category: "stationery",
        search: "Pilot",
        exclusivesOnly: true,
        sortBy: "lowest_jp",
        noPrices: true,
        personal: true,
      },
      "biggest_usd_saved",
    );
    const parsed = new URL(filteredUrl);
    expect(parsed.hash).toBe("");
    const back = parseUrlState(parsed.search, parsed.hash, CATS);
    expect(back).toEqual({
      tab: "finds",
      category: "stationery",
      search: "Pilot",
      exclusivesOnly: true,
      sortBy: "lowest_jp",
      noPrices: true,
      personal: true,
    });
  });

  it("keeps #tools and #deals hash on non-default tabs", () => {
    const url = buildShareUrl(
      "https://developerguo.github.io/yencart/",
      {
        tab: "tools",
        category: "all",
        search: "",
        exclusivesOnly: false,
        sortBy: "featured",
        noPrices: false,
        personal: false,
      },
      "featured",
    );
    expect(url).toBe("https://developerguo.github.io/yencart/#tools");
  });
});
