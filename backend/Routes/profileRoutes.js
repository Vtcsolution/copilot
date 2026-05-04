// backend/routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const {
  createProfile,
  getProfileById,
  getAllProfiles,
  updateProfile,
  deleteProfile,
} = require('../controllers/profileController');

// Route definitions
router.route('/')
  .post(createProfile)      // Create new profile
  .get(getAllProfiles);      // Get all profiles

router.route('/:profileId')
  .get(getProfileById)       // Get single profile
  .put(updateProfile)        // Update profile
  .delete(deleteProfile);    // Delete profile

module.exports = router;