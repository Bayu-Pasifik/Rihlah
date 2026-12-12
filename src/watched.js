const KEY = 'rihlah:ditonton';

export function getWatched() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

export function markWatched(slug) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set([...getWatched(), slug])]));
  } catch {
    // penyimpanan diblokir: abaikan
  }
}
