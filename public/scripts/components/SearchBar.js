import { el } from '../utils/dom.js';

export default function SearchBar({ onSearch } = {}) {
  const city = el('input', { class: 'input', placeholder: 'City' });
  const from = el('input', { class: 'input', type: 'date' });
  const to = el('input', { class: 'input', type: 'date' });
  const guests = el('input', { class: 'input', type: 'number', min: '1', value: '2' });
  const btn = el('button', { class: 'btn' }, 'Search');

  btn.addEventListener('click', () => onSearch?.({ city: city.value, from: from.value, to: to.value, guests: guests.value }));

  return el('div', { class: 'card' },
    el('div', { class: 'body' },
      el('div', { class: 'row' },
        el('label', { class: 'label' }, 'City'), city,
        el('label', { class: 'label' }, 'From'), from,
        el('label', { class: 'label' }, 'To'), to,
        el('label', { class: 'label' }, 'Guests'), guests,
        btn
      )
    )
  );
}
