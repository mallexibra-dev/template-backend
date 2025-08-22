import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';

// Import routes
import routes from './routes/index.js';

// Import middlewares
import notFound from './middlewares/notFound.js';
import errorHandler from './middlewares/errorHandler.js';

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev')); // Log HTTP requests

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'OK' });
});

// API routes
app.use('/api/v1', routes);

// Error handling middlewares
app.use(notFound);
app.use(errorHandler);

export default app;
