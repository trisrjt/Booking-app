import { request } from './client.js';

export const BookingsAPI = {
  async search(params) {
    // Example: return request(`/bookings/search?${new URLSearchParams(params)}`);
    return Promise.resolve([{ id: 'RM-101', title: 'Deluxe Room', price: 129, guests: 2, city: 'Paris' }]);
  },
  async get(id) {
    // Example: return request(`/bookings/${id}`);
    return Promise.resolve({ id, title: 'Deluxe Room', price: 129, guests: 2, city: 'Paris', description: 'Cozy place near center.' });
  },
};
