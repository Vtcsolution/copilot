// backend/controllers/profileController.js
const UserProfile = require('../models/UserProfile');

// Helper function to generate unique profile ID
const generateProfileId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 10000);
  return `PROF-${timestamp}-${random}`;
};

// @desc    Create new user profile
// @route   POST /api/profile
// @access  Public
const createProfile = async (req, res) => {
  try {
    const { skills, interests, goalJob, experienceLevel } = req.body;

    console.log('Received data:', { skills, interests, goalJob, experienceLevel });

    // Validation
    if (!skills || !interests || !goalJob) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: skills, interests, goalJob',
      });
    }

    // Generate unique profileId
    let profileId = generateProfileId();
    let existingProfile = await UserProfile.findOne({ profileId });
    
    // Ensure uniqueness (rare, but handle collisions)
    while (existingProfile) {
      profileId = generateProfileId();
      existingProfile = await UserProfile.findOne({ profileId });
    }

    // Create new profile with generated profileId
    const profile = new UserProfile({
      skills,
      interests,
      goalJob,
      experienceLevel: experienceLevel || 'beginner',
      profileId: profileId,
    });

    console.log('Profile before save:', profile);
    await profile.save();
    console.log('Profile after save:', profile);

    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      profileId: profile.profileId,
      createdAt: profile.createdAt,
      data: {
        skills: profile.skills,
        interests: profile.interests,
        goalJob: profile.goalJob,
        experienceLevel: profile.experienceLevel,
      },
    });
  } catch (error) {
    console.error('Detailed error:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    
    // Handle duplicate key error
    if (error.code === 11000) {
      // Retry with new profileId
      try {
        const { skills, interests, goalJob, experienceLevel } = req.body;
        const newProfileId = generateProfileId();
        const profile = new UserProfile({
          skills,
          interests,
          goalJob,
          experienceLevel: experienceLevel || 'beginner',
          profileId: newProfileId,
        });
        await profile.save();
        
        return res.status(201).json({
          success: true,
          message: 'Profile created successfully (retry)',
          profileId: profile.profileId,
          createdAt: profile.createdAt,
          data: {
            skills: profile.skills,
            interests: profile.interests,
            goalJob: profile.goalJob,
            experienceLevel: profile.experienceLevel,
          },
        });
      } catch (retryError) {
        return res.status(500).json({
          success: false,
          message: 'Server error after retry',
          error: retryError.message,
        });
      }
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get single user profile by ID
// @route   GET /api/profile/:profileId
// @access  Public
const getProfileById = async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ profileId: req.params.profileId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        profileId: profile.profileId,
        skills: profile.skills,
        interests: profile.interests,
        goalJob: profile.goalJob,
        experienceLevel: profile.experienceLevel,
        createdAt: profile.createdAt,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get all user profiles
// @route   GET /api/profile
// @access  Public
const getAllProfiles = async (req, res) => {
  try {
    const profiles = await UserProfile.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/profile/:profileId
// @access  Public
const updateProfile = async (req, res) => {
  try {
    const { skills, interests, goalJob, experienceLevel } = req.body;
    
    // Find and update profile
    const profile = await UserProfile.findOne({ profileId: req.params.profileId });
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }
    
    // Update fields
    if (skills) profile.skills = skills;
    if (interests) profile.interests = interests;
    if (goalJob) profile.goalJob = goalJob;
    if (experienceLevel) profile.experienceLevel = experienceLevel;
    
    await profile.save();
    
    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        profileId: profile.profileId,
        skills: profile.skills,
        interests: profile.interests,
        goalJob: profile.goalJob,
        experienceLevel: profile.experienceLevel,
        updatedAt: profile.updatedAt,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Delete user profile
// @route   DELETE /api/profile/:profileId
// @access  Public
const deleteProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findOneAndDelete({ profileId: req.params.profileId });
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Profile deleted successfully',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  createProfile,
  getProfileById,
  getAllProfiles,
  updateProfile,
  deleteProfile,
};