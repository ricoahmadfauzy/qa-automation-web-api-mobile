import { config } from '../../utils/config.js';

export class BookingService {
  constructor(request) {
    this.request = request;
  }

  async createBooking(payload) {
    return this.request.post(
      `${config.api.baseUrl}/booking`,
      {
        data: payload,
      }
    );
  }

  async getBooking(id) {
    return this.request.get(
      `${config.api.baseUrl}/booking/${id}`
    );
  }

  async updateBooking(id, token, payload) {
    return this.request.put(
      `${config.api.baseUrl}/booking/${id}`,
      {
        headers: {
          Cookie: `token=${token}`,
        },
        data: payload,
      }
    );
  }

  async deleteBooking(id, token) {
    return this.request.delete(
      `${config.api.baseUrl}/booking/${id}`,
      {
        headers: {
          Cookie: `token=${token}`,
        },
      }
    );
  }
}