import { Router } from 'express';
import controller from '../controllers/products.controller.js';
import { validate } from '../middlewares/validate.js';
import { createProductSchema, updateProductSchema } from '../validations/product.validation.js';
import { authenticate, userOrAdmin } from '../middlewares/auth.js';

const router = Router();

// Product routes (read public, write protected)
router.get('/', controller.index);                    // Get all products (public)
router.get('/:id', controller.show);                  // Get product by ID (public)
router.post('/', authenticate, userOrAdmin, validate(createProductSchema), controller.create);     // Create product (authenticated)
router.put('/:id', authenticate, userOrAdmin, validate(updateProductSchema), controller.update);   // Update product (authenticated)
router.delete('/:id', authenticate, userOrAdmin, controller.destroy);            // Delete product (authenticated)

export default router;
