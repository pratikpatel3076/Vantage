const mongoose = require('mongoose');

const startupSchema = new mongoose.Schema({
  founderName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  startupName: {
    type: String,
    required: true,
    trim: true
  },
  sector: {
    type: String,
    required: true,
    enum: ['Fintech', 'Healthtech', 'Edtech', 'Agritech', 'SaaS', 'DeepTech', 'Climate', 'Consumer', 'Other']
  },
  stage: {
    type: String,
    required: true,
    enum: ['Idea', 'Prototype/POC', 'MVP', 'Early Revenue', 'Growth']
  },
  description: {
    type: String,
    required: true
  },
  fundingAskLakhs: {
    type: Number,
    required: true,
    min: 0
  },
  teamSize: {
    type: Number,
    required: true,
    min: 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Startup', startupSchema);
