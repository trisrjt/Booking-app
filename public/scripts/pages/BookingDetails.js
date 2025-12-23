import { el } from '../utils/dom.js';

export default function BookingDetails({ id }) {
  return el('section', { class: 'container' },
    el('div', { class: 'card' }, el('div', { class: 'body' }, `Booking Details for ${id}`))
  );
}
