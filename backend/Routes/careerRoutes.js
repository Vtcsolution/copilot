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
const { fetchCareerSuggestions } = require('../services/geminiService');

// SPECIFIC ROUTES (MUST COME FIRST)
router.post('/recommendations', getRecommendations);
router.get('/skills', getAllSkills);
router.get('/interests', getAllInterests);
router.get('/goal-jobs', getAllGoalJobs);

// NEW: AI-powered career suggestions based on skills (fallback if no DB matches)
router.post('/suggest-careers', async (req, res) => {
  try {
    const { skills, experienceLevel } = req.body;
    
    if (!skills) {
      return res.status(400).json({
        success: false,
        message: 'Skills are required'
      });
    }
    
    console.log(`🤖 AI suggesting careers for skills: ${skills}`);
    const suggestions = await fetchCareerSuggestions(skills, experienceLevel);
    
    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    console.error('Career suggestion error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// COLLECTION ROUTES
router.get('/', getAllCareers);

// DYNAMIC ROUTES (MUST COME LAST)
router.get('/:id', getCareerById);

module.exports = router;