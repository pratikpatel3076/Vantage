const express = require('express');
const router = express.Router();
const FundingOpportunity = require('../models/FundingOpportunity');

// GET /api/opportunities - List all seeded opportunities
router.get('/', async (req, res) => {
  try {
    const opportunities = await FundingOpportunity.find({}).sort({ name: 1 });
    res.json(opportunities);
  } catch (error) {
    console.error("Error fetching opportunities:", error);
    res.status(500).json({ error: "Failed to fetch funding opportunities: " + error.message });
  }
});

module.exports = router;
