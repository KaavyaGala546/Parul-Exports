// Thin line-art, same style as the site's chilli ornament, for products without a photo
const ICONS = {
  pickles: <><path d="M15 11h18v5H15zM16 16c-3 2-4 4-4 7v14a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V23c0-3-1-5-4-7" /><path d="M12 25h24M12 35h24" /><path d="M19 31c2-3 7-3 10-1-2 3-7 3-10 1Z" /></>,
  chutney: <><path d="M8 23h32c0 9-6 15-16 15S8 32 8 23Z" /><path d="M18 38v3h12v-3M12 23c3-4 7-5 12-5s9 1 12 5" /><path d="M29 18 38 7M22 14c-3-1-4-4-3-7 3 1 5 4 3 7Z" /></>,
  bakery: <><path d="M9 21c-4-6 2-11 8-10h14c6-1 12 4 8 10l-2 2v15H11V23Z" /><path d="M18 18l3 5M24 18l3 5M30 18l3 5" /></>,
  namkeen: <><path d="M8 25h32l-4 13a3 3 0 0 1-3 2H15a3 3 0 0 1-3-2Z" /><path d="M11 25c0-4 3-6 6-5 1-5 6-7 9-3 4-2 8 1 7 4 3 0 4 2 4 4" /><path d="M17 20c2 0 4 2 4 5M26 17c-2 2-2 5 0 8M15 32h18" /></>,
  fmcg: <><path d="M7 19h20v22H7zM7 25h20M12 19v-4h10v4" /><path d="M31 41V20l2-4V9h5v7l3 4v21ZM31 28h10M31 35h10" /></>,
  oil: <><path d="M20 6h8v5h-8zM21 11v5c-4 3-6 6-6 11v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V27c0-5-2-8-6-11v-5" /><path d="M24 24c3 4 4 6 4 8a4 4 0 0 1-8 0c0-2 1-4 4-8Z" /></>,
  grocery: <><path d="M9 20h30l-3 21H12ZM16 20c0-6 3-10 8-10s8 4 8 10" /><path d="M24 36v-9M24 31c-4 0-5-2-5-5 3 0 5 2 5 5ZM24 34c4 0 5-2 5-5-3 0-5 2-5 5Z" /></>,
  pulp: <><path d="M31 13c8 5 9 16 2 23-7 6-18 5-22-2-4-8 3-12 8-16 4-4 7-7 12-5Z" /><path d="M31 13c0-3 1-5 3-7M32 10c4-3 7-2 9 0-3 2-6 3-9 0ZM17 33c5 2 11 0 14-6" /></>,
  jaggery: <><path d="M7 38 11 25h13l4 13ZM11 25l3-3h13l5 13-4 3M24 25l3-3" /><path d="M17 22l3-10h12l4 12-6 5M20 12l3-3h12l5 12-4 3M32 12l3-3" /></>,
  tea: <><path d="M9 21h25v9c0 6-4 10-9 10h-7c-5 0-9-4-9-10ZM34 24h3a4 4 0 0 1 0 9h-4" /><path d="M21 40v-9M21 35c-4 0-6-2-6-6 4 0 6 2 6 6ZM21 33c0-3 2-5 6-5 0 4-2 5-6 5ZM17 16c-2-3 2-4 0-8M25 16c-2-3 2-4 0-8" /></>,
  coffee: <><path d="M31 9c9 6 9 18 1 26s-19 7-22 1c-4-8 0-18 8-24 5-4 9-5 13-3Z" /><path d="M31 9c-1 7-3 10-9 13s-10 7-12 14" /></>,
  soda: <><path d="M14 13h20l-2 28H16ZM12 13h24M25 13l3-8h6" /><path d="M15 22h18" /><circle cx="21" cy="28" r="1.4" /><circle cx="27" cy="32" r="1.4" /><circle cx="22" cy="36" r="1.4" /></>,
  sweets: <><path d="M6 32h36c-2 6-6 8-10 8H16c-4 0-8-2-10-8Z" /><circle cx="16" cy="26" r="6" /><circle cx="32" cy="26" r="6" /><circle cx="24" cy="15" r="6" /><path d="M22 14l2-2 2 2M14 25l2-2 2 2M30 25l2-2 2 2" /></>,
};

export default function FoodIcon({ name }) {
  return (
    <svg viewBox="0 0 48 48" className="pr-card__icon" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
