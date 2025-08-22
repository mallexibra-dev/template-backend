import { Router } from 'express';
import controller from '../controllers/categories.controller.js';
import { validate } from '../middlewares/validate.js';
import { createCategorySchema, updateCategorySchema } from '../validations/category.validation.js';
import { authenticate, userOrAdmin } from '../middlewares/auth.js';

const router = Router();

// Category routes (read public, write protected)
router.get('/', controller.index);                    // Get all categories (public)
router.get('/:id', controller.show);                  // Get category by ID (public)
router.post('/', authenticate, userOrAdmin, validate(createCategorySchema), controller.create);     // Create category (authenticated)
router.put('/:id', authenticate, userOrAdmin, validate(updateCategorySchema), controller.update);   // Update category (authenticated)
router.delete('/:id', authenticate, userOrAdmin, controller.destroy);            // Delete category (authenticated)

export default router;
