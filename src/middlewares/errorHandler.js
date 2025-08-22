// Middleware untuk handle errors
export default function errorHandler(err, req, res, next) {
  // Log error untuk debugging
  console.error(err);
  
  // Get status code dari error atau default 500
  const status = err.status || 500;
  
  // Send error response
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
}