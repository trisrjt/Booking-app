import { el } from '../utils/dom.js';

export default function SearchResults() {
  return el('section', { class: 'container' },
    el('div', { class: 'card' }, el('div', { class: 'body' }, 'Search Results'))
  );
}
