const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');

const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const { verifyEmailConfig } = require('./utils/emailService');

// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Connect DB
connectDB();

// Verify email setup
//verifyEmailConfig();

// Security
app.use(helmet());

// CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Logger
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

// Contact limiter
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5
});

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Portfolio Backend API is running'
  });
});

// Routes
app.use('/api/contact', contactLimiter, require('./routes/contact'));
app.use('/api/auth', require('./routes/auth'));

// 404
app.use('*', (req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Error handler
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5005;
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// Handle crashes
process.on('unhandledRejection', err => {
  console.error(err);
  server.close(() => process.exit(1));
});

module.exports = app;