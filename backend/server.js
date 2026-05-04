// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const profileRoutes = require('./Routes/profileRoutes');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/profile', profileRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({
    message: 'Career Copilot API is running 🚀',
    version: '1.0.0',
    endpoints: {
      'POST /api/profile': 'Create user profile',
      'GET /api/profile/:profileId': 'Get profile by ID',
      'GET /api/profile': 'Get all profiles',
      'PUT /api/profile/:profileId': 'Update profile',
      'DELETE /api/profile/:profileId': 'Delete profile',
    },
  });
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📍 API URL: http://localhost:${PORT}`);
});