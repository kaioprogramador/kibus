

import postgres from 'postgres';

const database = process.env.DB_URL;

if (!database) {
 console.error('DB_URL não encontrada no arquivo .env');
  process.exit(1);
}

export const sql = postgres(database);
