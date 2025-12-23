import { el } from '../utils/dom.js';
import BookingForm from '../components/BookingForm.js';

export default function Checkout() {
  const section = el('section', { class: 'container' });
  section.appendChild(BookingForm({ onSubmit: () => location.hash = '#/confirmation' }));
  return section;
}
