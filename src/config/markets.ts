export type MarketId = "jp" | "de" | "uk";

export type CategoryId =
  | "stationery"
  | "jbeauty"
  | "watches"
  | "kitchen"
  | "bags_travel"
  | "snacks"
  | "books";

export interface MarketConfig {
  id: MarketId;
  name: string;
  currency: string;
  symbol: string;
  defaultFxToUsd: number;
  amazonDomain: string;
  amazonDirectMerchantId?: string;
  englishLangParam?: string;
  baseShippingUsd: number;
  extraItemShippingUsd: number;
  categoryDutyRates: Record<CategoryId, number>;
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
    amazonDirectMerchantId: "AN1VRQENFRJN5",
    englishLangParam: "en_US",
    baseShippingUsd: 22,
    extraItemShippingUsd: 4.5,
    categoryDutyRates: {
      books: 0,
      stationery: 0.125,
      jbeauty: 0.125,
      bags_travel: 0.125,
      kitchen: 0.08,
      watches: 0.06,
      snacks: 0.10,
    },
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
    baseShippingUsd: 24,
    extraItemShippingUsd: 5.5,
    categoryDutyRates: {
      books: 0,
      stationery: 0.10,
      jbeauty: 0.10,
      bags_travel: 0.12,
      kitchen: 0.06,
      watches: 0.06,
      snacks: 0.08,
    },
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
    baseShippingUsd: 24,
    extraItemShippingUsd: 5.5,
    categoryDutyRates: {
      books: 0,
      stationery: 0.10,
      jbeauty: 0.10,
      bags_travel: 0.12,
      kitchen: 0.06,
      watches: 0.06,
      snacks: 0.08,
    },
    supportsLocalPickup: false,
    active: false,
  },
};
