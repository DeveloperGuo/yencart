export type MarketId = "jp" | "de" | "uk";

export type CategoryId =
  | "jbeauty"
  | "stationery"
  | "kitchen"
  | "bags_travel"
  | "snacks"
  | "watches";

export interface MarketConfig {
  id: MarketId;
  name: string;
  currency: string;
  symbol: string;
  defaultFxToUsd: number;
  amazonDomain: string;
  englishLangParam?: string;
  usDutyFreeAllowanceUsd: number;
  supportsLocalPickup: boolean;
  active: boolean;
}

export const MARKETS: Record<MarketId, MarketConfig> = {
  jp: {
    id: "jp",
    name: "Japan",
    currency: "JPY",
    symbol: "¥",
    defaultFxToUsd: 155,
    amazonDomain: "www.amazon.co.jp",
    englishLangParam: "en_US",
    usDutyFreeAllowanceUsd: 800,
    supportsLocalPickup: true,
    active: true,
  },
  de: {
    id: "de",
    name: "Germany",
    currency: "EUR",
    symbol: "€",
    defaultFxToUsd: 0.92,
    amazonDomain: "www.amazon.de",
    englishLangParam: "en_GB",
    usDutyFreeAllowanceUsd: 800,
    supportsLocalPickup: false,
    active: false,
  },
  uk: {
    id: "uk",
    name: "United Kingdom",
    currency: "GBP",
    symbol: "£",
    defaultFxToUsd: 0.79,
    amazonDomain: "www.amazon.co.uk",
    usDutyFreeAllowanceUsd: 800,
    supportsLocalPickup: false,
    active: false,
  },
};
