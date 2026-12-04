import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db, pool } from './db.js';

async function main() {
  await migrate(db, { migrationsFolder: './drizzle' });
  console.log('Migrations completed successfully.');
  await pool.end();
}

main();