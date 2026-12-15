// Recently viewed practices, kept per browser. Seeded so the demo never looks empty.
const KEY = "pic.recent.v1";
export type RecentItem = { coid: string; at: number };

const HOUR = 3600_000;
const seed = (): RecentItem[] => {
  const now = Date.now();
  return [
    { coid: "30112", at: now - 2 * HOUR },
    { coid: "30155", at: now - 26 * HOUR },
    { coid: "30147", at: now - 3 * 24 * HOUR },
    { coid: "30194", at: now - 4 * 24 * HOUR },
    { coid: "30188", at: now - 7 * 24 * HOUR },
    { coid: "30171", at: now - 8 * 24 * HOUR },
  ];
};

export function getRecent(): RecentItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as RecentItem[];
  } catch { /* storage unavailable */ }
  return seed();
}

export function addRecent(coid: string) {
  const list = [{ coid, at: Date.now() }, ...getRecent().filter((r) => r.coid !== coid)].slice(0, 10);
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* ignore */ }
}

export function timeAgo(at: number) {
  const m = Math.round((Date.now() - at) / 60000);
  if (m < 1) return "Just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h > 1 ? "s" : ""} ago`;
  const d = Math.round(h / 24);
  if (d === 1) return "Yesterday";
  if (d < 7) return `${d} days ago`;
  return "Last week";
}
