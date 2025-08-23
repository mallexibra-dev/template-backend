import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string()
    .min(2, 'Product name must be at least 2 characters')
    .max(255, 'Product name must be less than 255 characters'),
  description: z.string()
    .max(1000, 'Description must be less than 1000 characters')
    .optional(),
  price: z.coerce.number()
    .int('Price must be an integer')
    .min(0, 'Price must be greater than or equal to 0'),
  categoryId: z.coerce.number()
    .int('Category ID must be an integer')
    .positive('Category ID must be positive')
});

export const updateProductSchema = z.object({
  name: z.string()
    .min(2, 'Product name must be at least 2 characters')
    .max(255, 'Product name must be less than 255 characters')
    .optional(),
  description: z.string()
    .max(1000, 'Description must be less than 1000 characters')
    .optional(),
  price: z.coerce.number()
    .int('Price must be an integer')
    .min(0, 'Price must be greater than or equal to 0')
    .optional(),
  categoryId: z.coerce.number()
    .int('Category ID must be an integer')
    .positive('Category ID must be positive')
    .optional()
}).refine(data => data.name || data.description || data.price !== undefined || data.categoryId, {
  message: 'At least one field must be provided for update'
}); 