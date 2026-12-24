const env =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env
    : ({} as Record<string, string | undefined>);

export const SITE_CONFIG = {
  name: "YenCart",
  tagline: "What to order on Amazon Japan to your hotel or konbini — with USD comparisons & live ¥ ⇄ $ math.",
  disclosure:
    "As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Reference JP/US retail prices are estimates for comparison — always verify live prices on Amazon.",
  showReferencePrices: (env.VITE_HIDE_REF_PRICES ?? "").trim().toLowerCase() !== "true",
  jpTag: (env.VITE_AMZN_JP_TAG ?? "").trim(),
  usTag: (env.VITE_AMZN_US_TAG ?? "").trim(),
} as const;
