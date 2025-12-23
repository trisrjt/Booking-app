import { el } from '../utils/dom.js';

export default function Footer() {
  const year = new Date().getFullYear();
  return el('footer', {}, `© ${year} Booking App`);
}
