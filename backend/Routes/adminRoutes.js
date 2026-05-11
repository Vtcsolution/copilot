// backend/routes/adminRoutes.js - COMPLETE VERSION WITH AUTO-FETCH
const express = require('express');
const router = express.Router();
const { adminAuth } = require('../middleware/adminAuth');
const { fetchCareerData } = require('../services/geminiService');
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
  refreshCareerData,
  getDashboardStats
} = require('../controllers/adminController');

// Apply admin authentication to all routes
router.use(adminAuth);

// Dashboard
router.get('/dashboard/stats', getDashboardStats);

// ============ AUTO-FETCH CAREER DATA (NEW) ============
// backend/routes/adminRoutes.js - Update auto-fetch endpoint
// backend/routes/adminRoutes.js - Add this route at the top
router.post('/auto-fetch-career', async (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Career title is required'
      });
    }
    
    console.log(`🤖 Auto-fetching for: ${title}`);
    const liveData = await fetchCareerData(title);
    
    res.json({
      success: true,
      message: 'Data fetched from Gemini API',
      data: {
        description: `${title} - ${liveData.industryTrends}`,
        requiredSkills: liveData.requiredSkills,
        interests: [title.split(' ')[0]],
        averageSalary: liveData.salaryRange,
        growthRate: liveData.growthRate,
        commonRoles: liveData.commonRoles
      }
    });
    
  } catch (error) {
    console.error('Auto-fetch error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
// Career Management
router.post('/careers', createCareer);
router.get('/careers', getAllCareersAdmin);
router.get('/careers/:id', getCareerById);
router.put('/careers/:id', updateCareer);
router.delete('/careers/:id', deleteCareer);
router.patch('/careers/:id/toggle', toggleCareerStatus);
router.post('/careers/bulk-import', bulkImportCareers);
router.post('/careers/:id/refresh', refreshCareerData);

// User Management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.get('/users/:id/recommendations', getUserRecommendations);
router.delete('/users/:id', deleteUser);

module.exports = router;