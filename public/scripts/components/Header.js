import { el } from '../utils/dom.js';

export default function Header() {
  return el('div', { class: 'header' },
    el('h1', {}, 'Booking App'),
    el('nav', { class: 'nav' },
      el('a', { class: 'link', href: '#/' }, 'Home'),
      el('a', { class: 'link', href: '#/search' }, 'Search'),
      el('a', { class: 'link', href: '#/checkout' }, 'Checkout')
    )
  );
}
