const env =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env
    : ({} as Record<string, string | undefined>);

export const SITE_CONFIG = {
  name: "YenCart",
  tagline: "Amazon Japan exclusives & honest US landed-cost math — without scraping.",
  disclosure:
    "As an Amazon Associate (Amazon.co.jp & Amazon.com), we may earn a commission from qualifying purchases. Prices shown in the calculator are editorial ballparks for estimation only — always verify live checkout prices on Amazon.",
  jpTag: (env.VITE_AMZN_JP_TAG ?? "").trim(),
  usTag: (env.VITE_AMZN_US_TAG ?? "").trim(),
} as const;
