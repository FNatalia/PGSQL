import { app } from './app.js';
import { pool } from './db.js';

const PORT = Number(process.env.PORT ?? 3000);

const server = app.listen(PORT, () => {
  console.log(`Server started: http://localhost:${PORT}`);
});

function shutdown(signal: string): void {
  console.log(`Received ${signal}, shutting down...`);
  server.close(async () => {
    await pool.end();
    console.log('Database connections closed');
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));   
process.on('SIGTERM', () => shutdown('SIGTERM')); 