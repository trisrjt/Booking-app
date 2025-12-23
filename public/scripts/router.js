import Home from './pages/Home.js';
import SearchResults from './pages/SearchResults.js';
import BookingDetails from './pages/BookingDetails.js';
import Checkout from './pages/Checkout.js';
import Confirmation from './pages/Confirmation.js';

const routes = [
  { path: /^#\/?$/, view: () => Home() },
  { path: /^#\/search/?$/, view: () => SearchResults() },
  { path: /^#\/booking\/(.+)$/, view: (id) => BookingDetails({ id }) },
  { path: /^#\/checkout/?$/, view: () => Checkout() },
  { path: /^#\/confirmation/?$/, view: () => Confirmation() },
];

export function resolveRoute() {
  const hash = location.hash || '#/';
  for (const r of routes) {
    const m = hash.match(r.path);
    if (m) return r.view(...m.slice(1));
  }
  return Home();
}

export function initRouter(onChange) {
  window.addEventListener('hashchange', () => onChange(resolveRoute()));
}
