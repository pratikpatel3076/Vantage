const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Startup = require('../models/Startup');
const Evaluation = require('../models/Evaluation');
const { evaluateStartupWithGroq } = require('../services/groqService');
const { getRankedMatchesForStartup } = require('../services/matchingService');

// An id that cannot exist is simply not found
router.param('id', (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(404).json({ error: "Startup not found" })
);

// POST /api/startups - Create proposal, trigger Groq evaluation, save and return both
router.post('/', async (req, res) => {
  try {
    const { founderName, email, startupName, sector, stage, description, fundingAskLakhs, teamSize } = req.body;

    if (!founderName || !email || !startupName || !sector || !stage || !description || fundingAskLakhs === undefined || teamSize === undefined) {
      return res.status(400).json({ error: "All required startup fields must be provided." });
    }

    // 1. Save Startup
    const startup = new Startup({
      founderName,
      email,
      startupName,
      sector,
      stage,
      description,
      fundingAskLakhs: Number(fundingAskLakhs),
      teamSize: Number(teamSize)
    });
    const invalid = startup.validateSync();
    if (invalid) {
      return res.status(400).json({ error: `Please correct: ${Object.keys(invalid.errors).join(', ')}` });
    }
    await startup.save();

    // 2. Trigger Groq evaluation synchronously
    const { evaluationData, rawResponse } = await evaluateStartupWithGroq(startup);

    // 3. Save Evaluation
    const evaluation = new Evaluation({
      startupId: startup._id,
      readinessScore: evaluationData.readinessScore,
      strengths: evaluationData.strengths,
      weaknesses: evaluationData.weaknesses,
      risks: evaluationData.risks,
      improvementSuggestions: evaluationData.improvementSuggestions,
      summary: evaluationData.summary,
      rawModelResponse: rawResponse
    });
    await evaluation.save();

    res.status(201).json({
      startup,
      evaluation
    });
  } catch (error) {
    console.error("Error in POST /api/startups:", error);
    res.status(500).json({ error: "Failed to process startup proposal" });
  }
});

// GET /api/startups/:id - Fetch startup + its evaluation
router.get('/:id', async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) {
      return res.status(404).json({ error: "Startup not found" });
    }

    const evaluation = await Evaluation.findOne({ startupId: startup._id }).sort({ createdAt: -1 });

    res.json({
      startup,
      evaluation
    });
  } catch (error) {
    console.error("Error in GET /api/startups/:id:", error);
    res.status(500).json({ error: "Failed to fetch startup" });
  }
});

// GET /api/startups/:id/matches - Compute + return ranked FundingOpportunity list with reasons
router.get('/:id/matches', async (req, res) => {
  try {
    const startup = await Startup.findById(req.params.id);
    if (!startup) {
      return res.status(404).json({ error: "Startup not found" });
    }

    const matches = await getRankedMatchesForStartup(startup);
    res.json(matches);
  } catch (error) {
    console.error("Error in GET /api/startups/:id/matches:", error);
    res.status(500).json({ error: "Failed to compute matches" });
  }
});

module.exports = router;
