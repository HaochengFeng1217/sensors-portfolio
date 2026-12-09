export function readPreference(key) {
  try { return JSON.parse(localStorage.getItem('motion-pool.' + key)); }
  catch { return null; }
}
export function savePreference(key, value) {
  try { localStorage.setItem('motion-pool.' + key, JSON.stringify(value)); }
  catch { /* The current session still works with storage disabled. */ }
}
