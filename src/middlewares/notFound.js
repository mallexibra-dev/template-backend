// Middleware untuk handle 404 Not Found
export default function notFound(req, res, next) {
  res.status(404).json({ 
    success: false, 
    message: 'Resource not found' 
  });
}
