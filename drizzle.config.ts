import { defineConfig } from 'drizzle-kit';
import { existsSync } from 'fs';

if (existsSync('.env')) {
  process.loadEnvFile();
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/schema.ts',   
  out: './drizzle',            
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});