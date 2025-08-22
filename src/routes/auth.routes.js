import { Router } from 'express';
import controller from '../controllers/auth.controller.js';
import { validate } from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../validations/auth.validation.js';
import { authenticate } from '../middlewares/auth.js';

const router = Router();

// Auth routes
router.post('/register', validate(registerSchema), controller.register);  // Register new user
router.post('/login', validate(loginSchema), controller.login);           // Login user
router.post('/logout', authenticate, controller.logout);                  // Logout user (protected)
router.get('/profile', authenticate, controller.profile);                 // Get user profile (protected)

export default router; 