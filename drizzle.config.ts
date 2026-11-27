import { defineConfig } from 'drizzle-kit';

process.loadEnvFile();

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema.ts',   // где описаны таблицы
  out: './drizzle',            // куда складывать миграции
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});