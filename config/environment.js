module.exports = {
  baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',

  credentials: {
    username: process.env.ADMIN_USERNAME || 'Admin',
    password: process.env.ADMIN_PASSWORD || 'admin123'
  },

  browser: 'chromium',
  headless: false,
  timeout: 30000
};