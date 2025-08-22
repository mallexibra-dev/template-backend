import dotenv from 'dotenv';

dotenv.config();

const common = {
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASS || 'postgres',
  database: process.env.DB_NAME || 'express_api_dev',
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 5432,
  dialect: 'postgres',
  dialectOptions: {
    ssl: process.env.DB_SSL === 'true' ? { require: true, rejectUnauthorized: false } : false
  },
  logging: false
};

export default {
  development: common,
  test: {
    ...common,
    database: process.env.DB_NAME_TEST || 'express_api_test'
  },
  production: {
    ...common,
    database: process.env.DB_NAME || 'express_api_prod',
    logging: false
  }
};
