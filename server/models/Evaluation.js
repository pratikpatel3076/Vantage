const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  startupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Startup',
    required: true
  },
  readinessScore: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  strengths: [{
    type: String
  }],
  weaknesses: [{
    type: String
  }],
  risks: [{
    type: String
  }],
  improvementSuggestions: [{
    type: String
  }],
  summary: {
    type: String,
    required: true
  },
  rawModelResponse: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Evaluation', evaluationSchema);
