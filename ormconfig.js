const isProduction = process.env.NODE_ENV === 'production';
const rootDir = isProduction ? 'dist' : 'src';
const extension = isProduction ? 'js' : 'ts';

module.exports = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5433,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'gostack_desafio06',
  entities: [`./${rootDir}/models/*.${extension}`],
  migrations: [`./${rootDir}/database/migrations/*.${extension}`],
  cli: {
    migrationsDir: './src/database/migrations',
  },
};
