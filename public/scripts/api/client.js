const BASE_URL = ''; // Set your API base URL here when available

export async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...options });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  if (res.status === 204) return null;
  return res.json();
}
