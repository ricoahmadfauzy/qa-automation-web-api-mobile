import { config } from '../../utils/config.js';

export class AuthService {
  constructor(request) {
    this.request = request;
  }

  async getToken() {
    const response = await this.request.post(
      `${config.api.baseUrl}/auth`,
      {
        data: {
          username: 'admin',
          password: 'password123',
        },
      }
    );

    const body = await response.json();

    return body.token;
  }
}