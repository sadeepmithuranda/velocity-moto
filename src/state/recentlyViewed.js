const STORAGE_KEY = "velocity-moto-recently-viewed";
const MAX_ITEMS = 6;

export function getRecentlyViewed() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function trackRecentlyViewed(productId) {
  try {
    const current = getRecentlyViewed().filter((id) => id !== productId);
    const next = [productId, ...current].slice(0, MAX_ITEMS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}
