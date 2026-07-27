const mongoose = require('mongoose');

const fundingOpportunitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Grant', 'Government Scheme', 'Incubator', 'Accelerator', 'VC', 'Angel Network']
  },
  sectorFocus: [{
    type: String
  }],
  stageFocus: [{
    type: String
  }],
  ticketSizeMinLakhs: {
    type: Number,
    default: 0
  },
  ticketSizeMaxLakhs: {
    type: Number,
    default: 1000
  },
  region: {
    type: String,
    default: 'Pan-India'
  },
  description: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('FundingOpportunity', fundingOpportunitySchema);
