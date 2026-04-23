import { Router, Request, Response } from 'express';
import { userStore } from '../store/user.store';
import { CreateUserDto, UpdateUserDto } from '../models/user.model';

const router = Router();

// GET /api/users — list all users
router.get('/', (_req: Request, res: Response) => {
  const users = userStore.findAll();
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

// GET /api/users/:id — get a single user by ID
router.get('/:id', (req: Request, res: Response) => {
  const user = userStore.findById(req.params.id);
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }
  res.json({ success: true, data: user });
});

// POST /api/users — create a new user
router.post('/', (req: Request, res: Response) => {
  const { name, email, address } = req.body as CreateUserDto;

  // Validate required fields
  if (!name || !email || !address) {
    res.status(400).json({
      success: false,
      message: 'name, email, and address are required',
    });
    return;
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400).json({ success: false, message: 'Invalid email format' });
    return;
  }

  // Enforce email uniqueness
  if (userStore.findByEmail(email)) {
    res.status(409).json({
      success: false,
      message: `Email '${email}' is already in use`,
    });
    return;
  }

  const user = userStore.create({ name, email, address });
  res.status(201).json({ success: true, data: user });
});

// PUT /api/users/:id — update an existing user
router.put('/:id', (req: Request, res: Response) => {
  const existing = userStore.findById(req.params.id);
  if (!existing) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  const dto = req.body as UpdateUserDto;

  // If email is being changed, check uniqueness
  if (dto.email && dto.email.toLowerCase() !== existing.email.toLowerCase()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(dto.email)) {
      res.status(400).json({ success: false, message: 'Invalid email format' });
      return;
    }
    if (userStore.findByEmail(dto.email)) {
      res.status(409).json({
        success: false,
        message: `Email '${dto.email}' is already in use`,
      });
      return;
    }
  }

  const updated = userStore.update(req.params.id, dto);
  res.json({ success: true, data: updated });
});

// DELETE /api/users/:id — delete a user
router.delete('/:id', (req: Request, res: Response) => {
  const deleted = userStore.delete(req.params.id);
  if (!deleted) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }
  res.json({ success: true, message: 'User deleted successfully' });
});

export default router;
