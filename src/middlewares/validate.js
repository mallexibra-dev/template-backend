// Middleware untuk validasi request body menggunakan Zod schema
export const validate = (schema) => {
  return (req, res, next) => {
    try {
      // Validate request body dengan schema
      const validatedData = schema.parse(req.body);
      
      // Replace request body dengan data yang sudah divalidasi
      req.body = validatedData;
      
      next();
    } catch (error) {
      console.error('Validation error:', error);
      
      // Handle Zod validation errors
      if (error?.issues && Array.isArray(error.issues)) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: error.issues.map(err => ({
            field: err.path.join('.'),
            message: err.message
          }))
        });
      }
      
      // Handle other Zod errors
      if (error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: error.errors || []
        });
      }
      
      // Handle any other errors
      console.error('Unexpected validation error:', error);
      return res.status(500).json({
        success: false,
        message: 'Internal server error during validation'
      });
    }
  };
}; 