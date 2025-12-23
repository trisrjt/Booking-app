import { el } from '../utils/dom.js';
import SearchBar from '../components/SearchBar.js';
import { BookingsAPI } from '../api/bookings.js';
import RoomCard from '../components/RoomCard.js';

export default function Home() {
  const section = el('section', { class: 'container' });
  const results = el('div', { class: 'card-list' });

  const search = SearchBar({
    async onSearch(params) {
      results.innerHTML = '';
      const items = await BookingsAPI.search(params);
      items.forEach((r) => results.appendChild(RoomCard(r)));
    }
  });

  section.appendChild(search);
  section.appendChild(results);
  return section;
}
