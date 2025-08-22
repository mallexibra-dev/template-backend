import { Router } from 'express';
import controller from '../controllers/users.controller.js';
import { validate } from '../middlewares/validate.js';
import { createUserSchema, updateUserSchema } from '../validations/user.validation.js';
import { authenticate, adminOnly } from '../middlewares/auth.js';

const router = Router();

// User routes (semua protected, admin only untuk create/update/delete)
router.get('/', authenticate, adminOnly, controller.index);                    // Get all users (admin only)
router.get('/:id', authenticate, adminOnly, controller.show);                  // Get user by ID (admin only)
router.post('/', authenticate, adminOnly, validate(createUserSchema), controller.create);     // Create user (admin only)
router.put('/:id', authenticate, adminOnly, validate(updateUserSchema), controller.update);   // Update user (admin only)
router.delete('/:id', authenticate, adminOnly, controller.destroy);            // Delete user (admin only)

export default router;
