import { Router } from 'express';
import { createUser, getUserByEmail } from './users.repository.js';

export const usersRouter = Router();


usersRouter.post('/', async (req, res) => {
  const {  name, email } = req.body ?? {};

  if (typeof email !== 'string' || !email.includes('@')) {
    res.status(400).json({ error: 'Field email is required and must be an email address' });
    return;
  }
  if (typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'Field name is required' });
    return;
  }
   const user = await createUser({  name: name.trim(), email: email.trim() });
  res.status(201).json(user);
});


usersRouter.get('/:email', async (req, res) => {
  const user = await getUserByEmail(req.params.email);

  if (!user) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  res.json(user);
});