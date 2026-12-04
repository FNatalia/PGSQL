import express, { type ErrorRequestHandler } from 'express';
import { usersRouter } from './users/users.routes.js';
import { EmailTakenError } from './users/users.repository.js';

export const app = express();

app.use(express.json()); 

app.use('/users', usersRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof EmailTakenError) {
    res.status(409).json({ error: err.message });
    return;
  }

  if (err.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Invalid JSON' });
    return;
  }

  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};

app.use(errorHandler);