// Remember where someone was reading before they tapped a link that leaves the page.
// Some app browsers (Subsplash's included) can't open a new tab, so the link replaces
// the notes. When the person comes back, the page reloads; this puts them back at the
// same spot. Nothing here leaves the device.

const KEY = 'sn:return:v1:';
const MAX_AGE = 30 * 60 * 1000; // an old position is worse than none

function stores() {
  const list = [];
  try { list.push(localStorage); } catch { /* unavailable */ }
  try { list.push(sessionStorage); } catch { /* unavailable */ }
  return list;
}

/** Save the spot. `index` is which outbound link was tapped, `top` its distance from the top of the screen. */
export function saveReturn(slug, { index, top, y }, now = Date.now()) {
  const value = JSON.stringify({ index, top, y, at: now });
  for (const s of stores()) {
    try { s.setItem(KEY + slug, value); return true; } catch { /* try the next one */ }
  }
  return false;
}

/** The saved spot, or null if there is none, it is stale, or it is unreadable. */
export function loadReturn(slug, now = Date.now()) {
  for (const s of stores()) {
    try {
      const raw = s.getItem(KEY + slug);
      if (!raw) continue;
      const v = JSON.parse(raw);
      if (v && Number.isFinite(v.at) && now - v.at >= 0 && now - v.at <= MAX_AGE) return v;
    } catch { /* ignore */ }
  }
  return null;
}

export function clearReturn(slug) {
  for (const s of stores()) {
    try { s.removeItem(KEY + slug); } catch { /* ignore */ }
  }
}

/** Where to scroll so the tapped link sits where it was. Falls back to the raw position. */
export function scrollTarget(saved, linkTop, scrollY) {
  if (saved && Number.isFinite(saved.index) && Number.isFinite(saved.top) && linkTop !== null) {
    return Math.max(0, Math.round(scrollY + linkTop - saved.top));
  }
  return Math.max(0, Math.round(saved && Number.isFinite(saved.y) ? saved.y : 0));
}
