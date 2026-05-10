import * as dotenv from 'dotenv';
dotenv.config({ path: './.env' }); // Ép hệ thống đọc đích danh file .env ở thư mục gốc

export default {
  schema: './src/models/*.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL, 
  },
};