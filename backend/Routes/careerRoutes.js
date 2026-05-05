// backend/routes/careerRoutes.js
const express = require('express');
const router = express.Router();
const {
  getRecommendations,
  getAllCareers,
  getAllSkills,
  getAllInterests,
  getAllGoalJobs,
  getCareerById
} = require('../controllers/careerController');

// SPECIFIC ROUTES (MUST COME FIRST)
router.post('/recommendations', getRecommendations);
router.get('/skills', getAllSkills);
router.get('/interests', getAllInterests);
router.get('/goal-jobs', getAllGoalJobs);

// COLLECTION ROUTES
router.get('/', getAllCareers);

// DYNAMIC ROUTES (MUST COME LAST)
router.get('/:id', getCareerById);

module.exports = router;