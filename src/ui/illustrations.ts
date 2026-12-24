import type { CategoryId } from "../config/markets";

export interface CategoryVisual {
  svg: string;
  bg: string;
  accent: string;
}

const VISUALS: Record<CategoryId, CategoryVisual> = {
  stationery: {
    bg: "#eef2f7",
    accent: "#2c4a70",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="20" y1="56" x2="100" y2="56" stroke="#2c4a70" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M52 14L68 14L72 30L60 52L48 30L52 14Z" fill="#dce5f0" stroke="#2c4a70" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="50" y="9" width="20" height="5" rx="1.5" fill="#2c4a70"/>
      <line x1="60" y1="30" x2="60" y2="51" stroke="#2c4a70" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="60" cy="29" r="3" fill="#eef2f7" stroke="#2c4a70" stroke-width="1.6"/>
      <path d="M84 36C84 36 90 43.5 90 47.5C90 50.8 87.3 53.5 84 53.5C80.7 53.5 78 50.8 78 47.5C78 43.5 84 36 84 36Z" fill="#c83e37" fill-opacity="0.18" stroke="#c83e37" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>`,
  },
  jbeauty: {
    bg: "#fbf1ee",
    accent: "#a54a3f",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="22" y1="58" x2="98" y2="58" stroke="#a54a3f" stroke-opacity="0.16" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="44" y="21" width="24" height="35" rx="5" fill="#f4dfd9" stroke="#a54a3f" stroke-width="1.8"/>
      <rect x="50" y="13" width="12" height="8" rx="2" fill="#fbf1ee" stroke="#a54a3f" stroke-width="1.8"/>
      <line x1="48" y1="32" x2="64" y2="32" stroke="#a54a3f" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="48" y1="37" x2="60" y2="37" stroke="#a54a3f" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M81 29C81 29 88 38.2 88 43.2C88 47.1 84.9 50.2 81 50.2C77.1 50.2 74 47.1 74 43.2C74 38.2 81 29 81 29Z" fill="#ffffff" stroke="#a54a3f" stroke-width="1.7" stroke-linejoin="round"/>
      <circle cx="79" cy="43" r="1.6" fill="#a54a3f" fill-opacity="0.35"/>
    </svg>`,
  },
  watches: {
    bg: "#f1f2f4",
    accent: "#2d333d",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="52" y="7" width="16" height="12" rx="2" fill="#dfe2e7" stroke="#2d333d" stroke-width="1.7"/>
      <rect x="52" y="53" width="16" height="12" rx="2" fill="#dfe2e7" stroke="#2d333d" stroke-width="1.7"/>
      <rect x="78" y="33" width="4" height="6" rx="1" fill="#2d333d"/>
      <circle cx="60" cy="36" r="19" fill="#ffffff" stroke="#2d333d" stroke-width="1.9"/>
      <circle cx="60" cy="36" r="15" stroke="#2d333d" stroke-opacity="0.2" stroke-width="1.2"/>
      <line x1="60" y1="22" x2="60" y2="25" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="60" y1="47" x2="60" y2="50" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="46" y1="36" x2="49" y2="36" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="71" y1="36" x2="74" y2="36" stroke="#2d333d" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="60" y1="36" x2="60" y2="27" stroke="#2d333d" stroke-width="1.9" stroke-linecap="round"/>
      <line x1="60" y1="36" x2="68" y2="39" stroke="#c83e37" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="60" cy="36" r="2" fill="#2d333d"/>
    </svg>`,
  },
  kitchen: {
    bg: "#f7f2ea",
    accent: "#6e4e2e",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="16" y1="54" x2="104" y2="54" stroke="#6e4e2e" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M18 39L72 23L73 41C55 44 33 43 18 39Z" fill="#e9ecf0" stroke="#3c434f" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M22 39C37 41.5 55 42 71 39.5" stroke="#3c434f" stroke-opacity="0.28" stroke-width="1.2"/>
      <rect x="72" y="29" width="7" height="10" rx="1" fill="#3c434f"/>
      <path d="M79 29L100 30C102 30 103 31.5 103 33.5V36C103 37.8 101.8 39.2 100 39.2L79 39V29Z" fill="#d9c3a6" stroke="#6e4e2e" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="83" y1="33" x2="99" y2="33" stroke="#6e4e2e" stroke-opacity="0.35" stroke-width="1.2"/>
    </svg>`,
  },
  bags_travel: {
    bg: "#edf4f1",
    accent: "#1f6f5b",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="24" y1="60" x2="96" y2="60" stroke="#1f6f5b" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M51 19V13C51 11.3 52.3 10 54 10H66C67.7 10 69 11.3 69 13V19" stroke="#1f6f5b" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="41" y="19" width="38" height="36" rx="6" fill="#d7e8e2" stroke="#1f6f5b" stroke-width="1.8"/>
      <line x1="51" y1="24" x2="51" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="60" y1="24" x2="60" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="69" y1="24" x2="69" y2="50" stroke="#1f6f5b" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="48" cy="57.5" r="2.8" fill="#1f6f5b"/>
      <circle cx="72" cy="57.5" r="2.8" fill="#1f6f5b"/>
    </svg>`,
  },
  snacks: {
    bg: "#edf5ef",
    accent: "#2e6b43",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="20" y1="57" x2="100" y2="57" stroke="#2e6b43" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="34" y="25" width="28" height="30" rx="4" fill="#d7eadc" stroke="#2e6b43" stroke-width="1.8"/>
      <rect x="32" y="19" width="32" height="7" rx="2" fill="#2e6b43"/>
      <rect x="40" y="34" width="16" height="11" rx="2" fill="#ffffff" stroke="#2e6b43" stroke-width="1.3"/>
      <rect x="75" y="42" width="12" height="13" rx="3" fill="#e5d4b7" stroke="#6e4e2e" stroke-width="1.7"/>
      <path d="M75 42C72 34 73 24 76 18H86C89 24 90 34 87 42" fill="#f3e9d6" stroke="#6e4e2e" stroke-width="1.7" stroke-linejoin="round"/>
      <line x1="78" y1="21" x2="77.5" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="81" y1="20" x2="81" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
      <line x1="84" y1="21" x2="84.5" y2="41" stroke="#6e4e2e" stroke-opacity="0.55" stroke-width="1.2"/>
    </svg>`,
  },
  books: {
    bg: "#f6f1e9",
    accent: "#7a5332",
    svg: `<svg viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <line x1="18" y1="57" x2="102" y2="57" stroke="#7a5332" stroke-opacity="0.18" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M60 22C52 17 38 17 28 21V51C38 47 52 47 60 52V22Z" fill="#ffffff" stroke="#7a5332" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M60 22C68 17 82 17 92 21V51C82 47 68 47 60 52V22Z" fill="#efe3d2" stroke="#7a5332" stroke-width="1.8" stroke-linejoin="round"/>
      <line x1="35" y1="29" x2="52" y2="27.5" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="35" y1="35" x2="50" y2="33.5" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <line x1="35" y1="41" x2="47" y2="40" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="69" y="25" width="15" height="16" rx="2" fill="#d7e4df" stroke="#7a5332" stroke-opacity="0.45" stroke-width="1.3"/>
      <path d="M78 18V34L81.5 31L85 34V18" fill="#c83e37" stroke="#c83e37" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`,
  },
};

export function getCategoryVisual(category: CategoryId): CategoryVisual {
  return VISUALS[category];
}
