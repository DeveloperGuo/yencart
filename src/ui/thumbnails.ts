export type VisualKind =
  | "sunscreen_tube"
  | "sunscreen_bottle"
  | "pump_bottle"
  | "mask_pack"
  | "hair_jar"
  | "serum_tube"
  | "lotion_bottle"
  | "ink_bottle"
  | "planner"
  | "fountain_pen"
  | "pencil"
  | "multipen"
  | "leather_journal"
  | "notebook_pack"
  | "chef_knife"
  | "mug"
  | "mandoline"
  | "nail_clipper"
  | "coffee_dripper"
  | "kitchen_shears"
  | "suitcase"
  | "sling_bag"
  | "umbrella"
  | "foldable_tote"
  | "toiletry_case"
  | "packing_cubes"
  | "daypack"
  | "cookie_tin"
  | "snack_box"
  | "matcha_tin"
  | "ramen_box"
  | "choc_box"
  | "watch_round"
  | "watch_square";

export interface VisualSpec {
  kind: VisualKind;
  bg: string;
  primary: string;
  accent: string;
  label?: string;
}

function escAttr(s: string): string {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function microLabel(text: string | undefined, x: number, y: number, color: string, size = 7): string {
  if (!text) return "";
  return `<text x="${x}" y="${y}" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-size="${size}" font-weight="800" fill="${color}" letter-spacing="-0.2">${escAttr(text)}</text>`;
}

function buildSilhouette(v: VisualSpec): string {
  const p = v.primary;
  const a = v.accent;
  switch (v.kind) {
    case "sunscreen_tube":
      return `<path d="M19 10H37L34 40H22L19 10Z" fill="${p}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="23" y="40" width="10" height="7" rx="1.5" fill="${a}"/>
        <line x1="20" y1="14" x2="36" y2="14" stroke="#fff" stroke-opacity="0.7" stroke-width="1.5"/>
        ${microLabel(v.label, 28, 29, "#fff", 8)}`;
    case "sunscreen_bottle":
      return `<rect x="17" y="18" width="22" height="29" rx="5" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="22" y="10" width="12" height="8" rx="2" fill="${a}"/>
        <rect x="20" y="25" width="16" height="12" rx="2" fill="#fff" fill-opacity="0.82"/>
        ${microLabel(v.label, 28, 34, a, 7)}`;
    case "pump_bottle":
      return `<path d="M23 11H34L36 14H30V18H26V14H23V11Z" fill="${a}"/>
        <rect x="17" y="19" width="22" height="28" rx="6" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <rect x="20" y="27" width="16" height="11" rx="2" fill="#fff" fill-opacity="0.85"/>
        ${microLabel(v.label, 28, 35, a, 6.5)}`;
    case "mask_pack":
      return `<rect x="13" y="11" width="30" height="35" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <line x1="13" y1="16" x2="43" y2="16" stroke="${a}" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="2 2"/>
        <circle cx="28" cy="30" r="8" fill="#fff" fill-opacity="0.22" stroke="#fff" stroke-width="1.2"/>
        ${microLabel(v.label, 28, 33, "#fff", 6.5)}`;
    case "hair_jar":
      return `<rect x="13" y="22" width="30" height="22" rx="5" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="11" y="15" width="34" height="8" rx="3" fill="${a}"/>
        <rect x="17" y="28" width="22" height="9" rx="2" fill="#fff" fill-opacity="0.85"/>
        ${microLabel(v.label, 28, 35, p, 6)}`;
    case "serum_tube":
      return `<path d="M22 10H34L32 39H24L22 10Z" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <rect x="25" y="39" width="6" height="8" rx="1" fill="${a}"/>
        <circle cx="28" cy="24" r="5" fill="${a}"/>
        ${microLabel(v.label, 28, 26.5, "#fff", 6.5)}`;
    case "lotion_bottle":
      return `<rect x="23" y="10" width="10" height="7" rx="2" fill="${a}"/>
        <rect x="16" y="17" width="24" height="30" rx="6" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <line x1="20" y1="26" x2="36" y2="26" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
        ${microLabel(v.label, 28, 37, a, 7)}`;
    case "ink_bottle":
      return `<rect x="22" y="10" width="12" height="7" rx="1.5" fill="${a}"/>
        <path d="M18 19H38L41 26V44C41 45.7 39.7 47 38 47H18C16.3 47 15 45.7 15 44V26L18 19Z" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="20" y="29" width="16" height="11" rx="1.5" fill="#fff" fill-opacity="0.9"/>
        ${microLabel(v.label, 28, 37, a, 6.5)}`;
    case "planner":
      return `<rect x="14" y="10" width="28" height="36" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="14" y="10" width="6" height="36" rx="1" fill="${a}"/>
        <path d="M33 46V39L35.5 41L38 39V46" fill="${a}"/>
        ${microLabel(v.label, 31, 29, "#fff", 7)}`;
    case "fountain_pen":
      return `<g transform="rotate(-38 28 28)">
        <rect x="24" y="8" width="8" height="27" rx="3" fill="${p}" stroke="${a}" stroke-width="1.4"/>
        <rect x="24" y="22" width="8" height="2.5" fill="${a}"/>
        <path d="M24 35H32L28 48L24 35Z" fill="#e6b85c" stroke="${a}" stroke-width="1.2" stroke-linejoin="round"/>
        <line x1="28" y1="39" x2="28" y2="47" stroke="${a}" stroke-width="1"/>
      </g>`;
    case "pencil":
      return `<g transform="rotate(-38 28 28)">
        <rect x="25" y="9" width="6" height="30" rx="2" fill="${p}" stroke="${a}" stroke-width="1.4"/>
        <rect x="24.5" y="24" width="7" height="4" fill="#c7cbd2"/>
        <path d="M25 39H31L28 47L25 39Z" fill="#d5dae0" stroke="${a}" stroke-width="1.2"/>
        <line x1="28" y1="45" x2="28" y2="48" stroke="${a}" stroke-width="1.4"/>
      </g>`;
    case "multipen":
      return `<g transform="rotate(-35 28 28)">
        <rect x="23" y="9" width="10" height="31" rx="3" fill="${p}" stroke="${a}" stroke-width="1.4"/>
        <rect x="32" y="13" width="2.2" height="10" rx="1" fill="${a}"/>
        <line x1="23" y1="30" x2="33" y2="30" stroke="${a}" stroke-width="1.4"/>
        <path d="M24 40H32L28 47L24 40Z" fill="#dce0e6" stroke="${a}" stroke-width="1.2"/>
      </g>`;
    case "leather_journal":
      return `<rect x="15" y="10" width="26" height="36" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <line x1="12" y1="28" x2="44" y2="28" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="2.6" fill="#d9c095" stroke="${a}" stroke-width="1"/>`;
    case "notebook_pack":
      return `<rect x="18" y="9" width="23" height="31" rx="2" fill="${a}" fill-opacity="0.35" stroke="${a}" stroke-width="1.2"/>
        <rect x="14" y="14" width="24" height="32" rx="2" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <line x1="18" y1="14" x2="18" y2="46" stroke="${a}" stroke-opacity="0.4" stroke-width="1.2"/>
        ${microLabel(v.label, 28, 32, a, 7.5)}`;
    case "chef_knife":
      return `<g transform="rotate(-30 28 28)">
        <path d="M9 28L33 21L34 30C25 32 16 31 9 28Z" fill="#e6eaef" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="34" y="23" width="13" height="5.5" rx="2" fill="${p}" stroke="${a}" stroke-width="1.4"/>
        <circle cx="38" cy="25.8" r="1" fill="#fff"/>
        <circle cx="43" cy="25.8" r="1" fill="#fff"/>
      </g>`;
    case "mug":
      return `<rect x="19" y="11" width="18" height="6" rx="2.5" fill="${a}"/>
        <rect x="18" y="17" width="20" height="30" rx="5" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <line x1="18" y1="22" x2="38" y2="22" stroke="#fff" stroke-opacity="0.55" stroke-width="1.5"/>
        ${microLabel(v.label, 28, 36, "#fff", 6)}`;
    case "mandoline":
      return `<g transform="rotate(-18 28 28)">
        <rect x="19" y="9" width="18" height="38" rx="4" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <rect x="21" y="22" width="14" height="5" rx="1" fill="#dfe4ea" stroke="${a}" stroke-width="1.2"/>
        <line x1="21" y1="24.5" x2="35" y2="24.5" stroke="${a}" stroke-width="1.2"/>
      </g>`;
    case "nail_clipper":
      return `<g transform="rotate(-24 28 28)">
        <path d="M11 31L41 25C43 25 45 27 45 29C45 31 43 33 41 33L11 33Z" fill="${p}" stroke="${a}" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M15 25L37 19" stroke="${a}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="15" cy="29" r="2" fill="${a}"/>
      </g>`;
    case "coffee_dripper":
      return `<path d="M14 14H42L34 39H22L14 14Z" fill="${p}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <rect x="16" y="39" width="24" height="5" rx="2" fill="${a}"/>
        <path d="M40 19C45 19 46 29 37 31" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        ${microLabel(v.label, 28, 28, a, 6.5)}`;
    case "kitchen_shears":
      return `<g transform="rotate(-20 28 28)">
        <circle cx="17" cy="21" r="5" fill="none" stroke="${a}" stroke-width="2.4"/>
        <circle cx="17" cy="34" r="5" fill="none" stroke="${a}" stroke-width="2.4"/>
        <path d="M22 23L44 30" stroke="${p}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M22 32L44 25" stroke="${a}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="30" cy="27.5" r="1.8" fill="#fff"/>
      </g>`;
    case "suitcase":
      return `<path d="M23 14V9C23 8 24 7 25 7H31C32 7 33 8 33 9V14" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="15" y="14" width="26" height="31" rx="4" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <line x1="22" y1="18" x2="22" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="28" y1="18" x2="28" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <line x1="34" y1="18" x2="34" y2="41" stroke="#fff" stroke-opacity="0.45" stroke-width="1.5"/>
        <circle cx="20" cy="47" r="2.2" fill="${a}"/>
        <circle cx="36" cy="47" r="2.2" fill="${a}"/>`;
    case "sling_bag":
      return `<path d="M12 18C18 11 38 11 44 18" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round"/>
        <rect x="13" y="21" width="30" height="22" rx="5" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <line x1="17" y1="29" x2="39" y2="29" stroke="${a}" stroke-width="1.4"/>
        <rect x="24" y="34" width="8" height="4" rx="1" fill="#fff" fill-opacity="0.7"/>`;
    case "umbrella":
      return `<path d="M11 28C11 17 19 11 28 11C37 11 45 17 45 28H11Z" fill="${p}" stroke="${a}" stroke-width="1.6" stroke-linejoin="round"/>
        <line x1="28" y1="8" x2="28" y2="42" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M28 42C28 45.5 23 46 22 43" fill="none" stroke="${a}" stroke-width="1.8" stroke-linecap="round"/>`;
    case "foldable_tote":
      return `<path d="M20 19V14C20 10.5 23.5 9 28 9C32.5 9 36 10.5 36 14V19" fill="none" stroke="${a}" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M14 19H42L40 44C40 45.5 38.8 46.5 37.3 46.5H18.7C17.2 46.5 16 45.5 16 44L14 19Z" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <path d="M21 24L25 42M28 24V42M35 24L31 42" stroke="#fff" stroke-opacity="0.45" stroke-width="1.3"/>`;
    case "toiletry_case":
      return `<rect x="13" y="16" width="30" height="27" rx="4" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <path d="M25 16V12C25 10.3 26.3 9 28 9C29.7 9 31 10.3 31 12" fill="none" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="13" y1="24" x2="43" y2="24" stroke="#fff" stroke-opacity="0.55" stroke-width="1.4"/>
        <rect x="20" y="30" width="16" height="8" rx="1.5" fill="#fff" fill-opacity="0.22"/>`;
    case "packing_cubes":
      return `<rect x="11" y="21" width="24" height="23" rx="4" fill="${p}" stroke="${a}" stroke-width="1.5"/>
        <rect x="22" y="12" width="23" height="20" rx="4" fill="${a}" fill-opacity="0.88" stroke="#fff" stroke-width="1.4"/>
        <rect x="26" y="17" width="15" height="9" rx="1.5" fill="#fff" fill-opacity="0.28"/>`;
    case "daypack":
      return `<path d="M22 14V11C22 9.5 23.5 8.5 28 8.5C32.5 8.5 34 9.5 34 11V14" fill="none" stroke="${a}" stroke-width="1.8"/>
        <rect x="15" y="13" width="26" height="33" rx="8" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="19" y="29" width="18" height="12" rx="3" fill="${a}" fill-opacity="0.28" stroke="#fff" stroke-opacity="0.5" stroke-width="1.2"/>
        <line x1="20" y1="19" x2="36" y2="19" stroke="${a}" stroke-width="1.6" stroke-linecap="round"/>`;
    case "cookie_tin":
      return `<rect x="10" y="16" width="36" height="26" rx="4" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="15" y="21" width="26" height="16" rx="2" fill="#fff" fill-opacity="0.85" stroke="${a}" stroke-width="1"/>
        ${microLabel(v.label, 28, 32, a, 6.5)}`;
    case "snack_box":
      return `<rect x="10" y="15" width="36" height="27" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <path d="M10 15L46 42" stroke="${a}" stroke-opacity="0.18" stroke-width="8"/>
        <rect x="15" y="21" width="26" height="15" rx="2" fill="#fff" fill-opacity="0.92"/>
        ${microLabel(v.label, 28, 31.5, a, 6.5)}`;
    case "matcha_tin":
      return `<rect x="16" y="17" width="24" height="29" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="14" y="11" width="28" height="7" rx="2" fill="${a}"/>
        <rect x="20" y="25" width="16" height="13" rx="2" fill="#fff" fill-opacity="0.9"/>
        ${microLabel(v.label, 28, 34, a, 6.5)}`;
    case "ramen_box":
      return `<rect x="11" y="13" width="34" height="31" rx="3" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="11" y="22" width="34" height="14" fill="${a}"/>
        ${microLabel(v.label, 28, 31.5, "#fff", 6.5)}`;
    case "choc_box":
      return `<rect x="12" y="12" width="32" height="32" rx="4" fill="${p}" stroke="${a}" stroke-width="1.6"/>
        <rect x="17" y="18" width="22" height="20" rx="2" fill="${a}" fill-opacity="0.22" stroke="${a}" stroke-width="1.1"/>
        ${microLabel(v.label, 28, 31, "#fff", 6.5)}`;
    case "watch_round":
      return `<rect x="23" y="6" width="10" height="9" rx="1.5" fill="#cbd1da" stroke="${a}" stroke-width="1.2"/>
        <rect x="23" y="41" width="10" height="9" rx="1.5" fill="#cbd1da" stroke="${a}" stroke-width="1.2"/>
        <rect x="41" y="25.5" width="3" height="5" rx="1" fill="${a}"/>
        <circle cx="28" cy="28" r="14" fill="${p}" stroke="${a}" stroke-width="2"/>
        <line x1="28" y1="28" x2="28" y2="19" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="28" y1="28" x2="35" y2="30" stroke="#e9eef5" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="1.8" fill="#fff"/>`;
    case "watch_square":
      return `<rect x="21" y="6" width="14" height="9" rx="1.5" fill="${a}"/>
        <rect x="21" y="41" width="14" height="9" rx="1.5" fill="${a}"/>
        <rect x="13" y="15" width="30" height="26" rx="6" fill="${a}" stroke="#14161b" stroke-width="1.4"/>
        <rect x="18" y="21" width="20" height="14" rx="2" fill="${p}"/>
        ${microLabel(v.label ?? "10:09", 28, 30.5, "#14161b", 6)}`;
  }
}

export function renderItemThumb(item: {
  name: string;
  imageUrl?: string;
  visual: VisualSpec;
}): string {
  if (item.imageUrl?.trim()) {
    return `<img class="item-thumb-img" src="${escAttr(item.imageUrl.trim())}" alt="${escAttr(item.name)}" loading="lazy" />`;
  }
  return `<div class="item-thumb-svg" style="background:${item.visual.bg};" aria-hidden="true">
    <svg viewBox="0 0 56 56" width="48" height="48" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${buildSilhouette(item.visual)}
    </svg>
  </div>`;
}
