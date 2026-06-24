export const config = {
  web: {
    baseUrl: process.env.WEB_BASE_URL,
    username: process.env.WEB_USERNAME,
    password: process.env.WEB_PASSWORD,
  },

  api: {
    baseUrl: process.env.API_BASE_URL,
  },
};