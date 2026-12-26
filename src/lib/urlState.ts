import type { CategoryId } from "../config/markets";

export type AppTab = "finds" | "deals" | "tools";

export interface FilterUrlState {
  tab: AppTab;
  category: CategoryId | "all";
  search: string;
  exclusivesOnly: boolean;
  sortBy?: string;
  noPrices: boolean;
  personal: boolean;
}

export function parseUrlState(
  search: string,
  hash: string,
  validCategories: readonly CategoryId[],
): FilterUrlState {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const validCatSet = new Set<string>(validCategories);

  const rawCat = (params.get("cat") ?? "").trim().toLowerCase();
  const category: CategoryId | "all" = validCatSet.has(rawCat)
    ? (rawCat as CategoryId)
    : "all";

  const cleanHash = hash.replace(/^#/, "").trim().toLowerCase();
  const rawTabParam = (params.get("tab") ?? "").trim().toLowerCase();

  let tab: AppTab = "finds";
  if (cleanHash === "deals" || rawTabParam === "deals") {
    tab = "deals";
  } else if (
    cleanHash === "tools" ||
    cleanHash === "calculator" ||
    cleanHash === "pickup-guide" ||
    rawTabParam === "tools"
  ) {
    tab = "tools";
  }

  const rawSort = (params.get("sort") ?? "").trim();

  return {
    tab,
    category,
    search: (params.get("q") ?? "").trim(),
    exclusivesOnly: params.get("excl") === "1",
    sortBy: rawSort || undefined,
    noPrices: params.get("noprices") === "1",
    personal: params.get("personal") === "1",
  };
}

export function buildShareUrl(
  baseHref: string,
  state: FilterUrlState,
  defaultSort: string,
): string {
  const url = new URL(baseHref);
  url.search = "";
  url.hash = "";

  if (state.category !== "all") {
    url.searchParams.set("cat", state.category);
  }
  const trimmedQ = state.search.trim();
  if (trimmedQ) {
    url.searchParams.set("q", trimmedQ);
  }
  if (state.exclusivesOnly) {
    url.searchParams.set("excl", "1");
  }
  if (state.sortBy && state.sortBy !== defaultSort) {
    url.searchParams.set("sort", state.sortBy);
  }
  if (state.noPrices) {
    url.searchParams.set("noprices", "1");
  }
  if (state.personal) {
    url.searchParams.set("personal", "1");
  }
  if (state.tab !== "finds") {
    url.hash = state.tab;
  }

  return url.toString();
}
