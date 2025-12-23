import { el } from '../utils/dom.js';

export default function Confirmation() {
  return el('section', { class: 'container' },
    el('div', { class: 'card' }, el('div', { class: 'body' }, '✅ Booking confirmed! Check your email for details.'))
  );
}
