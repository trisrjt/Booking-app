const KEY = 'booking-app';

export function read(key, fallback = null) {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    return key in data ? data[key] : fallback;
  } catch { return fallback; }
}

export function write(key, value) {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    data[key] = value;
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}
