import { Router } from 'express';

// Import route modules
import auth from './auth.routes.js';
import users from './users.routes.js';
import categories from './categories.routes.js';
import products from './products.routes.js';

const router = Router();

// Set up routes
router.use('/auth', auth);           // Authentication routes
router.use('/users', users);         // User management routes
router.use('/categories', categories); // Category routes
router.use('/products', products);    // Product routes

export default router;
