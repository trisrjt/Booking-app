import { el } from '../utils/dom.js';

export default function RoomCard(room) {
  return el('div', { class: 'card' },
    el('div', { class: 'body' },
      el('h3', { class: 'title' }, room.title || 'Room'),
      el('div', { class: 'meta' }, `${room.city || '—'} • ${room.guests || 2} guests`),
      el('div', { class: 'row' },
        el('div', { class: 'price' }, `$${room.price || 0}/night`),
        el('a', { class: 'btn secondary', href: `#/booking/${room.id}` }, 'View')
      )
    )
  );
}
