// backend/models/UserProfile.js - SIMPLE WORKING VERSION
const mongoose = require('mongoose');

const userProfileSchema = new mongoose.Schema({
  skills: {
    type: String,
    required: true,
    trim: true,
  },
  interests: {
    type: String,
    required: true,
    trim: true,
  },
  goalJob: {
    type: String,
    required: true,
    trim: true,
  },
  experienceLevel: {
    type: String,
    required: true,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner',
  },
  profileId: {
    type: String,
    unique: true,
  },
}, {
  timestamps: true,
});

// Remove the problematic middleware - generate profileId in controller instead

module.exports = mongoose.model('UserProfile', userProfileSchema);