import { el } from '../utils/dom.js';

export default function BookingForm({ onSubmit } = {}) {
  const name = el('input', { class: 'input', placeholder: 'Full name' });
  const email = el('input', { class: 'input', type: 'email', placeholder: 'Email' });
  const btn = el('button', { class: 'btn block' }, 'Confirm Booking');
  btn.addEventListener('click', () => onSubmit?.({ name: name.value, email: email.value }));
  return el('div', { class: 'card' }, el('div', { class: 'body' }, name, email, el('div', { style: 'height:8px' }), btn));
}
