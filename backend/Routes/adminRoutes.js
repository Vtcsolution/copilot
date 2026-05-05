// backend/routes/adminRoutes.js - COMPLETE VERSION
const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const {
  createCareer,
  updateCareer,
  deleteCareer,
  toggleCareerStatus,
  getAllCareersAdmin,
  getCareerById,
  bulkImportCareers,
  getAllUsers,
  getUserById,
  updateUser,
  getUserRecommendations,
  deleteUser,
  getDashboardStats
} = require('../controllers/adminController');

// Apply admin authentication to all routes
router.use(adminAuth);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// Career Management
router.post('/careers', createCareer);
router.get('/careers', getAllCareersAdmin);
router.get('/careers/:id', getCareerById);
router.put('/careers/:id', updateCareer);
router.delete('/careers/:id', deleteCareer);
router.patch('/careers/:id/toggle', toggleCareerStatus);
router.post('/careers/bulk-import', bulkImportCareers);

// User Management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.get('/users/:id/recommendations', getUserRecommendations);
router.delete('/users/:id', deleteUser);

module.exports = router;